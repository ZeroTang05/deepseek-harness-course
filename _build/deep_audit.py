#!/usr/bin/env python3
"""
全书 112 页深度交互接线审计与规模统计器（Deep Audit）
进一步核验：
1. 每道测验题 data-correct 的值是否精确匹配该题内某个 .quiz-option 的 data-value
2. 每个拖拽挑战 .dnd-zone 的 data-correct 是否精确匹配同容器内 .dnd-chip 的 data-answer
3. 每个找茬挑战 .bug-challenge 是否存在至少一个 checkBugLine(this, true) 正确行
4. 每个群聊剧场 .chat-window 是否具备 id 且至少包含 2 条 .chat-message
5. 每个分层演示 .layer-demo 的 showLayer('id', this) 引用的目标图层 #id 是否真实存在
6. 统计全书硬核教学指标
"""
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

COURSE_DIR = Path(__file__).resolve().parent.parent


class DeepWiringParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.ids = set()
        self.quiz_blocks = []
        self.current_quiz_block = None
        self.dnd_containers = []
        self.current_dnd = None
        self.bug_challenges = []
        self.current_bug = None
        self.chat_windows = []
        self.current_chat = None
        self.layer_targets = []
        self.stats = {
            "translations": 0,
            "terms": 0,
            "quizzes": 0,
            "flows": 0,
            "chats": 0,
            "archs": 0,
            "layers": 0,
            "bugs": 0,
            "dnds": 0,
            "callouts": 0,
            "cards": 0,
        }

    def handle_starttag(self, tag, attrs):
        amap = dict(attrs)
        cls = set(amap.get("class", "").split())
        eid = amap.get("id")
        if eid:
            self.ids.add(eid)

        marker = []

        if "translation-block" in cls:
            self.stats["translations"] += 1
        if "term" in cls:
            self.stats["terms"] += 1
        if "flow-animation" in cls:
            self.stats["flows"] += 1
        if "arch-diagram" in cls:
            self.stats["archs"] += 1
        if "layer-demo" in cls:
            self.stats["layers"] += 1
        if "callout" in cls:
            self.stats["callouts"] += 1
        if "pattern-card" in cls:
            self.stats["cards"] += 1

        if "quiz-question-block" in cls:
            self.stats["quizzes"] += 1
            self.current_quiz_block = {
                "correct": amap.get("data-correct", ""),
                "options": [],
            }
            self.quiz_blocks.append(self.current_quiz_block)
            marker.append("quiz_block")

        if "quiz-option" in cls and self.current_quiz_block is not None:
            self.current_quiz_block["options"].append(amap.get("data-value", ""))

        if "dnd-container" in cls:
            self.stats["dnds"] += 1
            self.current_dnd = {"id": eid, "chips": [], "zones": []}
            self.dnd_containers.append(self.current_dnd)
            marker.append("dnd")

        if "dnd-chip" in cls and self.current_dnd is not None:
            self.current_dnd["chips"].append(amap.get("data-answer", ""))
        if "dnd-zone" in cls and self.current_dnd is not None:
            self.current_dnd["zones"].append(amap.get("data-correct", ""))

        if "bug-challenge" in cls:
            self.stats["bugs"] += 1
            self.current_bug = {"true_lines": 0, "total_lines": 0}
            self.bug_challenges.append(self.current_bug)
            marker.append("bug")

        if "bug-line" in cls and self.current_bug is not None:
            self.current_bug["total_lines"] += 1
            oc = amap.get("onclick", "")
            if "true)" in oc:
                self.current_bug["true_lines"] += 1

        if "chat-window" in cls:
            self.stats["chats"] += 1
            self.current_chat = {"id": eid, "msgs": 0}
            self.chat_windows.append(self.current_chat)
            marker.append("chat")

        if "chat-message" in cls and self.current_chat is not None:
            self.current_chat["msgs"] += 1

        oc = amap.get("onclick", "")
        m = re.search(r"showLayer\(['\"]([^'\"]+)['\"]", oc)
        if m:
            self.layer_targets.append(m.group(1))

        self.stack.append((tag, marker))

    def handle_endtag(self, tag):
        while self.stack:
            t, markers = self.stack.pop()
            for mk in markers:
                if mk == "quiz_block":
                    self.current_quiz_block = None
                elif mk == "dnd":
                    self.current_dnd = None
                elif mk == "bug":
                    self.current_bug = None
                elif mk == "chat":
                    self.current_chat = None
            if t == tag:
                break


def main():
    pages = [COURSE_DIR / "index.html", COURSE_DIR / "glossary.html"] + sorted((COURSE_DIR / "pages").glob("p*.html"))
    totals = {
        "pages": len(pages),
        "chars": 0,
        "translations": 0,
        "terms": 0,
        "quizzes": 0,
        "flows": 0,
        "chats": 0,
        "archs": 0,
        "layers": 0,
        "bugs": 0,
        "dnds": 0,
        "callouts": 0,
        "cards": 0,
    }
    issues = []

    for p in pages:
        txt = p.read_text(encoding="utf-8")
        totals["chars"] += len(txt)
        parser = DeepWiringParser()
        parser.feed(txt)

        for k, v in parser.stats.items():
            totals[k] += v

        for idx, qb in enumerate(parser.quiz_blocks, 1):
            if qb["correct"] not in qb["options"]:
                issues.append(f"{p.name}: 第 {idx} 道测验题 data-correct='{qb['correct']}' 不在选项列表 {qb['options']} 中")

        for dnd in parser.dnd_containers:
            if not dnd["id"]:
                issues.append(f"{p.name}: .dnd-container 缺少容器 id")
            for z in dnd["zones"]:
                if z not in dnd["chips"]:
                    issues.append(f"{p.name}: .dnd-zone data-correct='{z}' 不在可用芯片 {dnd['chips']} 中")

        for bc in parser.bug_challenges:
            if bc["true_lines"] < 1:
                issues.append(f"{p.name}: .bug-challenge 缺少正确目标行 checkBugLine(this, true)")

        for cw in parser.chat_windows:
            if not cw["id"]:
                issues.append(f"{p.name}: .chat-window 缺少唯一 id")
            if cw["msgs"] < 2:
                issues.append(f"{p.name}: .chat-window 消息数少于 2 条")

        for lt in parser.layer_targets:
            if lt not in parser.ids:
                issues.append(f"{p.name}: showLayer 引用了不存在的图层 #{lt}")

    if issues:
        print(f"[deep-audit] ❌ 发现 {len(issues)} 处交互接线隐患：")
        for i in issues:
            print(f"  - {i}")
        sys.exit(1)

    print("[deep-audit] ✅ 112 页深层交互接线审计 100% 零缺陷通过！")
    print("────────────────────────────────────────────────")
    for k, v in totals.items():
        print(f"  {k:15s}: {v:,}")
    print("────────────────────────────────────────────────")


if __name__ == "__main__":
    main()
