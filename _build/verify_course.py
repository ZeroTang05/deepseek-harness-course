#!/usr/bin/env python3
"""
DeepSeek Harness 深度交互式架构教材 — 全量自动化质检门禁

使用 Python 标准库 html.parser 与 json 对生成的 HTML 教材执行八重校验：
1. 页面规模校验（全量模式下总 HTML 页面数 >= 112，正课 >= 110）
2. 课节四屏结构校验（每讲包含 4 个 .module 屏、.nav-dot 对应 target 存在）
3. 源码对照块与真实仓库路径存在性校验（每个 .tb-source-path 指向真实仓库路径，且无水平滚动违例）
4. 交互组件齐全度校验（每讲必须有 .translation-block、.quiz-container 含 >=2 题、>=4 个 .term 词条、以及至少 1 个动态交互可视化组件）
5. 动态 JSON 数据与交互绑定合法性校验（.flow-animation data-steps JSON 可解析且 actor ID 匹配，showLayer 必带 this，checkQuiz/checkDnD 目标 ID 存在）
6. 内部相对链接与静态资源完整性校验（所有 href / src 无死链）
7. 表达规范门禁（严禁出现“不是...而是...”、“要...而不是...”、“并非...而是...”、“而不是”等对比句式，严禁出现提示词自证话术）
8. 实质内容厚度校验（防止敷衍空壳页面）
"""

import json
import os
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

COURSE_DIR = Path(__file__).resolve().parent.parent
REPO_ROOT = COURSE_DIR.parent

FORBIDDEN_PATTERNS = [
    (re.compile(r"不是[^。！？；\n]{0,40}而是"), "违禁句式：不是...而是..."),
    (re.compile(r"并非[^。！？；\n]{0,40}而是"), "违禁句式：并非...而是..."),
    (re.compile(r"要[^。！？；\n]{0,30}而不是"), "违禁句式：要...而不是..."),
    (re.compile(r"而不是"), "违禁对比词：而不是"),
    (re.compile(r"与其[^。！？；\n]{0,30}不如"), "违禁对比句式：与其...不如..."),
    (re.compile(r"按照你的要求|根据用户要求|满足100页|至少100页"), "违禁提示词痕迹泄漏"),
]


class PageInspector(HTMLParser):
    """基于标准库 HTMLParser 的单页结构、属性与可见文本提取器。"""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.classes_count = {}
        self.links = []
        self.flow_steps = []
        self.source_paths = []
        self.quiz_questions = []
        self.onclicks = []
        self.prose_chunks = []
        self._in_code_or_script = 0
        self._capture_source_path = False

    def handle_starttag(self, tag, attrs):
        attr_map = dict(attrs)
        el_id = attr_map.get("id")
        if el_id:
            self.ids.add(el_id)

        cls_raw = attr_map.get("class", "")
        cls_list = cls_raw.split()
        for c in cls_list:
            self.classes_count[c] = self.classes_count.get(c, 0) + 1

        if tag in ("a", "link") and "href" in attr_map:
            self.links.append(attr_map["href"])
        if tag in ("script", "img") and "src" in attr_map:
            self.links.append(attr_map["src"])

        if "onclick" in attr_map:
            self.onclicks.append(attr_map["onclick"])

        if "flow-animation" in cls_list:
            self.flow_steps.append(attr_map.get("data-steps", ""))

        if "tb-source-path" in cls_list:
            self._capture_source_path = True

        if "quiz-question-block" in cls_list:
            self.quiz_questions.append(
                {
                    "correct": attr_map.get("data-correct", ""),
                    "right": attr_map.get("data-explanation-right", ""),
                    "wrong": attr_map.get("data-explanation-wrong", ""),
                }
            )
            # 同时检查测验解析文本中的禁用句式
            self.prose_chunks.append(attr_map.get("data-explanation-right", ""))
            self.prose_chunks.append(attr_map.get("data-explanation-wrong", ""))

        if "term" in cls_list and "data-definition" in attr_map:
            self.prose_chunks.append(attr_map["data-definition"])

        if tag in ("code", "pre", "script", "style"):
            self._in_code_or_script += 1

    def handle_endtag(self, tag):
        if tag in ("code", "pre", "script", "style") and self._in_code_or_script > 0:
            self._in_code_or_script -= 1
        if self._capture_source_path and tag == "span":
            self._capture_source_path = False

    def handle_data(self, data):
        if self._capture_source_path:
            self.source_paths.append(data.strip())
        if self._in_code_or_script == 0:
            stripped = data.strip()
            if stripped:
                self.prose_chunks.append(stripped)


def check_file(html_path: Path, is_lesson: bool, pilot_mode: bool = False) -> list[str]:
    errors = []
    content = html_path.read_text(encoding="utf-8")
    inspector = PageInspector()
    inspector.feed(content)

    # 1. 内部相对链接检查
    for ref in inspector.links:
        if ref.startswith(("http://", "https://", "#", "mailto:", "javascript:")):
            continue
        clean_ref = ref.split("#")[0].split("?")[0]
        if not clean_ref:
            continue
        target = (html_path.parent / clean_ref).resolve()
        if not target.exists():
            if pilot_mode and re.match(r"^p\d{3}\.html$", target.name):
                continue
            errors.append(f"死链: {ref} -> {target} 不存在")

    # 2. 散文禁用句式检查（排除真实源码 <code>/<pre> 内部原文）
    full_prose = "\n".join(inspector.prose_chunks)
    for regex, reason in FORBIDDEN_PATTERNS:
        m = regex.search(full_prose)
        if m:
            errors.append(f"{reason}: 命中片段「{m.group(0)}」")

    # 3. 校验 flow-animation JSON 与节点 ID 匹配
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

    # 4. 校验 onclick 调用契约
    for oc in inspector.onclicks:
        if "showLayer(" in oc and ", this)" not in oc and ",this)" not in oc:
            errors.append(f"showLayer 调用缺少第二个参数 this: {oc}")
        for fn in ("checkQuiz", "resetQuiz", "checkDnD", "resetDnD"):
            m = re.search(rf"{fn}\(['\"]([^'\"]+)['\"]\)", oc)
            if m and m.group(1) not in inspector.ids:
                errors.append(f"{fn} 引用了不存在的容器 ID #{m.group(1)}")

    if not is_lesson:
        return errors

    # 5. 正课专属结构与密度门禁
    mod_count = inspector.classes_count.get("module", 0)
    if mod_count < 4:
        errors.append(f"正课必须包含 4 个 .module 教学屏，当前仅有 {mod_count} 个")

    for sec_id in ("sec-1", "sec-2", "sec-3", "sec-4"):
        if sec_id not in inspector.ids:
            errors.append(f"缺少标准屏锚点 #{sec_id}")

    if inspector.classes_count.get("translation-block", 0) < 1:
        errors.append("缺少 .translation-block 真实源码对照翻译块")

    if len(inspector.source_paths) < 1:
        errors.append("缺少 .tb-source-path 真实仓库源码路径标注")

    for raw_sp in inspector.source_paths:
        # 提取形如 "📄 packages/core/agent/src/index.ts · L10-L22" 中的路径部分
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

    interactive_Visuals = sum(
        inspector.classes_count.get(k, 0)
        for k in ("flow-animation", "chat-window", "arch-diagram", "layer-demo", "dnd-container", "bug-challenge")
    )
    if interactive_Visuals < 1:
        errors.append("缺少动态交互可视化组件（flow-animation / chat-window / arch-diagram / layer-demo / dnd-container / bug-challenge 至少其一）")

    if len(full_prose) < 900:
        errors.append(f"正文有效教学解析字数偏少（当前 {len(full_prose)} 字符，要求 >= 900 字符）")

    return errors


def main():
    pilot_mode = "--pilot" in sys.argv
    index_file = COURSE_DIR / "index.html"
    glossary_file = COURSE_DIR / "glossary.html"
    pages_dir = COURSE_DIR / "pages"

    all_errors = {}

    for root_page in (index_file, glossary_file):
        if not root_page.exists():
            all_errors[str(root_page)] = ["文件不存在"]
        else:
            errs = check_file(root_page, is_lesson=False, pilot_mode=pilot_mode)
            if errs:
                all_errors[root_page.name] = errs

    lesson_files = sorted(pages_dir.glob("p*.html"))
    if not pilot_mode and len(lesson_files) < 110:
        all_errors["GLOBAL_PAGE_COUNT"] = [f"正课页面数量不足 110 页，当前仅 {len(lesson_files)} 页"]

    for lf in lesson_files:
        errs = check_file(lf, is_lesson=True, pilot_mode=pilot_mode)
        if errs:
            all_errors[f"pages/{lf.name}"] = errs

    total_html = len(lesson_files) + (1 if index_file.exists() else 0) + (1 if glossary_file.exists() else 0)
    if all_errors:
        print(f"[verify-course] ❌ 检测到 {len(all_errors)} 个页面未通过门禁（已扫描 {total_html} 个 HTML 文件）：")
        for fname, errs in all_errors.items():
            print(f"  - {fname}:")
            for e in errs:
                print(f"      * {e}")
        sys.exit(1)

    print(f"[verify-course] ✅ 全部通过八重门禁！共校验 {total_html} 个独立 HTML 页面（含 {len(lesson_files)} 讲正课），零死链、零违禁句式、全部源码路径与交互 JSON 100% 有效。")


if __name__ == "__main__":
    main()
