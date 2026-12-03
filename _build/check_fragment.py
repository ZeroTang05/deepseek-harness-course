#!/usr/bin/env python3
"""
单讲或多讲片段独立质检器（供并行撰写子 Agent 自检使用，无并发文件写冲突）。
用法：python3 dsh-course/_build/check_fragment.py p002 p003 ...
"""
import sys
from pathlib import Path
from verify_course import PageInspector, FORBIDDEN_PATTERNS, REPO_ROOT
import json
import re

FRAG_DIR = Path(__file__).resolve().parent / "raw-fragments"


def check_one_fragment(lesson_id: str) -> list[str]:
    frag_path = FRAG_DIR / f"{lesson_id}.html"
    if not frag_path.exists():
        return [f"片段文件不存在: {frag_path}"]

    content = frag_path.read_text(encoding="utf-8")
    errors = []

    for forbidden_tag in ("<!DOCTYPE", "<html", "<head", "<body", "<script", "<style"):
        if forbidden_tag.lower() in content.lower():
            errors.append(f"片段严禁包含外层骨架标签 {forbidden_tag}")

    if '<div class="module-content">' not in content:
        errors.append('缺少精确的 <div class="module-content"> 容器标签')

    inspector = PageInspector()
    inspector.feed(content)

    full_prose = "\n".join(inspector.prose_chunks)
    for regex, reason in FORBIDDEN_PATTERNS:
        m = regex.search(full_prose)
        if m:
            errors.append(f"{reason}: 命中片段「{m.group(0)}」")

    for raw_steps in inspector.flow_steps:
        try:
            steps = json.loads(raw_steps)
            if not isinstance(steps, list) or len(steps) < 3:
                errors.append("flow-animation data-steps 至少需要 3 个步骤")
            for s in steps:
                for key in ("from", "to"):
                    if s.get("packet") and s.get(key):
                        expected_id = f"flow-{s[key]}"
                        if expected_id not in inspector.ids:
                            errors.append(f"flow-animation 引用了不存在的节点 #{expected_id}")
        except Exception as exc:
            errors.append(f"flow-animation data-steps JSON 解析失败: {exc}")

    for oc in inspector.onclicks:
        if "showLayer(" in oc and ", this)" not in oc and ",this)" not in oc:
            errors.append(f"showLayer 调用缺少第二个参数 this: {oc}")
        for fn in ("checkQuiz", "resetQuiz", "checkDnD", "resetDnD"):
            m = re.search(rf"{fn}\(['\"]([^'\"]+)['\"]\)", oc)
            if m and m.group(1) not in inspector.ids:
                errors.append(f"{fn} 引用了不存在的容器 ID #{m.group(1)}")

    mod_count = inspector.classes_count.get("module", 0)
    if mod_count < 4:
        errors.append(f"片段必须包含 4 个 .module 教学屏，当前仅有 {mod_count} 个")

    for sec_id in ("sec-1", "sec-2", "sec-3", "sec-4"):
        if sec_id not in inspector.ids:
            errors.append(f"缺少标准屏锚点 #{sec_id}")

    if inspector.classes_count.get("translation-block", 0) < 1:
        errors.append("缺少 .translation-block 真实源码对照翻译块")

    if len(inspector.source_paths) < 1:
        errors.append("缺少 .tb-source-path 真实仓库源码路径标注")

    for raw_sp in inspector.source_paths:
        cleaned = re.sub(r"^[^\w.@/-]+", "", raw_sp).split("·")[0].split("(")[0].strip()
        cleaned = re.sub(r":\d+.*$", "", cleaned).strip()
        if not cleaned or not (REPO_ROOT / cleaned).exists():
            errors.append(f"标注的源码路径在仓库中不存在: 「{raw_sp}」 (解析为 {cleaned})")

    if inspector.classes_count.get("term", 0) < 4:
        errors.append(f"悬浮术语词条 (.term) 数量不足 4 个（当前 {inspector.classes_count.get('term', 0)} 个）")

    if len(inspector.quiz_questions) < 2:
        errors.append(f"实战测验题目 (.quiz-question-block) 少于 2 道（当前 {len(inspector.quiz_questions)} 道）")
    for idx, q in enumerate(inspector.quiz_questions, 1):
        if not q["correct"] or not q["right"] or not q["wrong"]:
            errors.append(f"第 {idx} 道测验题缺少 data-correct / data-explanation-right / data-explanation-wrong")

    interactive_visuals = sum(
        inspector.classes_count.get(k, 0)
        for k in ("flow-animation", "chat-window", "arch-diagram", "layer-demo", "dnd-container", "bug-challenge")
    )
    if interactive_visuals < 1:
        errors.append("缺少动态交互可视化组件")

    if len(full_prose) < 850:
        errors.append(f"正文有效教学解析字数偏少（当前 {len(full_prose)} 字符，要求 >= 850 字符）")

    return errors


def main():
    ids = sys.argv[1:]
    if not ids:
        print("用法: python3 check_fragment.py p001 [p002 ...]")
        sys.exit(1)

    failed = False
    for lid in ids:
        lid = lid.replace(".html", "")
        errs = check_one_fragment(lid)
        if errs:
            failed = True
            print(f"❌ {lid} 未通过检查:")
            for e in errs:
                print(f"   - {e}")
        else:
            print(f"✅ {lid} 检查通过！")

    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
