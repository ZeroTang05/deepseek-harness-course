# DeepSeek Harness 教材单讲片段编写规范（AUTHORING_SPEC）

每个课节片段文件位于 `dsh-course/_build/raw-fragments/pXXX.html`（如 `p001.html` ~ `p110.html`）。
构建脚本 `build-site.mjs` 会自动注入 `<head>`、顶栏、左侧全书目录树、`#sec-1` 顶部的标准课节大标题横幅（`module-header`）以及 `#sec-4` 底部的打卡与上下页跳转栏（`tb-lesson-footer`）。

因此，`raw-fragments/pXXX.html` **只编写 4 个 `<section class="module">`**，严禁包含 `<!DOCTYPE>`、`<html>`、`<head>`、`<body>`、`<style>` 或 `<script>`。

---

## 一、四屏标准骨架（每讲必须包含 `#sec-1` ~ `#sec-4`）

```html
<section class="module" id="sec-1" style="background: var(--color-bg)">
  <div class="module-content">
    <div class="module-body">
      <section class="screen animate-in">
        <h2 class="screen-heading">一、[直觉与概念标题]</h2>
        <!-- 每段最多 2-3 句话，配合 .pattern-cards / .icon-rows / .callout / .term -->
      </section>
    </div>
  </div>
</section>

<section class="module" id="sec-2" style="background: var(--color-bg-warm)">
  <div class="module-content">
    <div class="module-body">
      <section class="screen animate-in">
        <h2 class="screen-heading">二、[数据流与交互追踪标题]</h2>
        <!-- 必须包含至少 1 个动态交互组件：.flow-animation / .chat-window / .arch-diagram / .layer-demo -->
      </section>
    </div>
  </div>
</section>

<section class="module" id="sec-3" style="background: var(--color-bg)">
  <div class="module-content">
    <div class="module-body">
      <section class="screen animate-in">
        <h2 class="screen-heading">三、[真实源码逐行精读标题]</h2>
        <!-- 必须包含 1~2 组 .tb-source-header + .translation-block，代码 100% 原样摘自仓库真实文件 -->
      </section>
    </div>
  </div>
</section>

<section class="module" id="sec-4" style="background: var(--color-bg-warm)">
  <div class="module-content">
    <div class="module-body">
      <section class="screen animate-in">
        <h2 class="screen-heading">四、[DSH 设计理念升华与实战检验标题]</h2>
        <!-- 架构权衡洞见 (.callout / .pattern-cards) + 至少 2 道情境应用题 (.quiz-container)，可选配 .bug-challenge 或 .dnd-container -->
      </section>
    </div>
  </div>
</section>
```

---

## 二、硬性质量与文风铁律（`verify_course.py` 机械门禁强制检查）

1. **严禁使用以下对比句式（0 容忍，发现即门禁报错）**：
   - 严禁出现：`不是...而是...`、`并非...而是...`、`要...而不是...`、`而不是`、`与其...不如...`！
   - 需要表达设计选择时，直接正面陈述系统做了什么、解决了什么问题；如需对比两种方案，使用并列表格或左右卡片客观陈述各自职责，绝不用“不是A而是B”或“A而不是B”句式！
   - 严禁出现任何提示词自证痕迹（如“按照你的要求”、“满足100页”等）。
2. **控制段落长度，视觉优先**：
   - 每个 `<p>` 最多 2–3 句话！第 4 句话必须拆成卡片（`.pattern-cards`）、图标行（`.icon-rows`）、编号步骤卡（`.step-cards`）、流程箭头（`.flow-steps`）或配置徽章列表（`.badge-list`）。
3. **术语即学即解 + 悬浮词条（`.term`）每讲至少 5 个**：
   - 首次出现的专业词或英文缩写，正文紧跟简单直白的中文解释，并用 `<span class="term" data-definition="1-2句大白话定义及实际沟通用法">术语</span>` 包裹。
4. **源码 100% 真实原样拷贝（严禁篡改、删减省略号或捏造代码）**：
   - 必须先用 `read_file` 阅读本讲 `repoPaths` 下的真实仓库文件，挑出紧凑、完整、自解释的 5–14 行真实代码原样放入 `.translation-code`，对 `<`, `>`, `&` 做标准 HTML 转义（`&lt;`, `&gt;`, `&amp;`），并用 `.code-keyword` / `.code-string` / `.code-function` / `.code-property` / `.code-comment` / `.code-number` 高亮。
   - 每个 `.translation-block` 上方紧邻放置 `.tb-source-header`：
     ```html
     <div class="tb-source-header animate-in">
       <span class="tb-source-path">📄 packages/core/agent/src/types.ts · L16–L19</span>
       <button type="button" class="tb-copy-btn">复制源码</button>
     </div>
     ```
     注意：`.tb-source-path` 中的仓库相对路径会被 `verify_course.py` 校验文件是否真实存在！

---

## 三、动态交互组件精确 HTML 契约（必须严格匹配 `main.js`）

### 1. 数据流动画（`.flow-animation`）
- `data-steps` 用单引号包裹合法 JSON 数组，内部字符串绝不含单引号 `'`！
- 若步骤含 `"packet":true,"from":"p001-a","to":"p001-b"`，下方 `.flow-actor` 的 `id` **必须**是 `id="flow-p001-a"` 和 `id="flow-p001-b"`（`main.js` 会自动在 `from`/`to` 前拼接 `flow-`）！`highlight` 写 `"flow-p001-a"`。
```html
<div class="flow-animation animate-in" data-steps='[
  {"highlight":"flow-p001-a","label":"第 1 步说明"},
  {"highlight":"flow-p001-b","label":"第 2 步说明","packet":true,"from":"p001-a","to":"p001-b"},
  {"highlight":"flow-p001-c","label":"第 3 步说明","packet":true,"from":"p001-b","to":"p001-c"}
]'>
  <div class="flow-actors">
    <div class="flow-actor" id="flow-p001-a"><div class="flow-actor-icon">🧠</div><span>角色A</span></div>
    <div class="flow-actor" id="flow-p001-b"><div class="flow-actor-icon">⚙️</div><span>角色B</span></div>
    <div class="flow-actor" id="flow-p001-c"><div class="flow-actor-icon">💾</div><span>角色C</span></div>
  </div>
  <div class="flow-packet"></div>
  <div class="flow-step-label">点击「下一步」观察数据流转</div>
  <div class="flow-controls">
    <button type="button" class="btn btn-primary flow-next-btn">下一步</button>
    <button type="button" class="btn flow-reset-btn">重置</button>
    <span class="flow-progress"></span>
  </div>
</div>
```

### 2. 组件群聊剧场（`.chat-window`）
```html
<div class="chat-window animate-in" id="chat-p001">
  <div class="chat-messages">
    <div class="chat-message" data-sender="loop" style="display:none">
      <div class="chat-avatar" style="background: var(--color-actor-1)">L</div>
      <div class="chat-bubble">
        <span class="chat-sender" style="color: var(--color-actor-1)">AgentLoop（主循环）</span>
        <p>对话内容...</p>
      </div>
    </div>
  </div>
  <div class="chat-typing" style="display:none">
    <div class="chat-avatar" id="chat-p001-typing-avatar">?</div>
    <div class="chat-typing-dots"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>
  </div>
  <div class="chat-controls">
    <button type="button" class="btn btn-primary chat-next-btn">下一条消息</button>
    <button type="button" class="btn chat-all-btn">自动播放</button>
    <button type="button" class="btn chat-reset-btn">重播</button>
    <span class="chat-progress"></span>
  </div>
</div>
```

### 3. 交互架构图（`.arch-diagram`）与分层切换（`.layer-demo`）
- `.arch-component` 通过 `data-desc="..."` 提供点击说明（`main.js` 自动绑定点击事件，无需手写 `onclick`）。
- `.layer-tab` **必须**写 `onclick="showLayer('layer-pXXX-1', this)"`（第二个参数 `this` 不可省略！）。

### 4. 情境应用测验（`.quiz-container`，每讲必含至少 2 道实战应用题）
- 严禁考死记硬背文件名或英文缩写全称！必须考架构判断、故障排查或需求落地决策。
```html
<div class="quiz-container animate-in" id="quiz-p001">
  <div class="quiz-question-block"
       data-correct="opt-b"
       data-explanation-right="肯定原理并点明架构收益..."
       data-explanation-wrong="温和指出盲点并引导理解正确机制...">
    <div class="scenario-context">
      <span class="scenario-label">实战情境 1</span>
      <p>具体工程情境描述...</p>
    </div>
    <h3 class="quiz-question">问题正文？</h3>
    <div class="quiz-options">
      <button type="button" class="quiz-option" data-value="opt-a" onclick="selectOption(this)"><div class="quiz-option-radio"></div><span>选项 A</span></button>
      <button type="button" class="quiz-option" data-value="opt-b" onclick="selectOption(this)"><div class="quiz-option-radio"></div><span>选项 B</span></button>
      <button type="button" class="quiz-option" data-value="opt-c" onclick="selectOption(this)"><div class="quiz-option-radio"></div><span>选项 C</span></button>
    </div>
    <div class="quiz-feedback"></div>
  </div>
  <button type="button" class="quiz-check-btn" onclick="checkQuiz('quiz-p001')">核对答案</button>
  <button type="button" class="quiz-reset-btn" onclick="resetQuiz('quiz-p001')">重新作答</button>
</div>
```
