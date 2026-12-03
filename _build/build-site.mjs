/**
 * DeepSeek Harness 深度交互式架构教材 — 确定性静态站点组装脚本
 *
 * 用法：
 *   node dsh-course/_build/build-site.mjs [--pilot]
 *
 * 功能：
 *   1. 生成门户首页 dsh-course/index.html
 *   2. 生成核心术语与包地图页 dsh-course/glossary.html
 *   3. 将 dsh-course/_build/raw-fragments/pXXX.html 组装为完整独立的 dsh-course/pages/pXXX.html
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const COURSE_ROOT = path.resolve(__dirname, '..');
const FRAGMENTS_DIR = path.join(__dirname, 'raw-fragments');
const PAGES_DIR = path.join(COURSE_ROOT, 'pages');

await import(pathToFileURL(path.join(COURSE_ROOT, 'assets', 'course-manifest.js')).href);
const COURSE = globalThis.DSH_COURSE;

const isPilot = process.argv.includes('--pilot');

/**
 * 转义 HTML 属性文本，防止特殊字符破坏标签属性
 */
function escAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * 构建通用 HTML 头部与顶栏骨架
 */
function renderDocHead({ title, basePath, accent, accentHover, accentLight, accentMuted }) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escAttr(title)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400;1,9..40,500&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${basePath}/assets/styles.css">
  <link rel="stylesheet" href="${basePath}/assets/textbook.css">
  <style>
    :root {
      --color-accent:       ${accent};
      --color-accent-hover: ${accentHover};
      --color-accent-light: ${accentLight};
      --color-accent-muted: ${accentMuted};
    }
  </style>
  <script src="${basePath}/assets/course-manifest.js" defer></script>
  <script src="${basePath}/assets/main.js" defer></script>
  <script src="${basePath}/assets/textbook.js" defer></script>
</head>`;
}

/**
 * 构建单个课节页面的底部打卡与上下页跳转栏
 */
function renderLessonFooter(lesson) {
  const prevCard = lesson.prev
    ? `<a class="tb-pager-card prev" id="tb-prev-link" href="${lesson.prev.id}.html">
        <span class="tb-pager-dir">← 上一讲 · 第 ${lesson.prev.num} 讲</span>
        <span class="tb-pager-title">${escAttr(lesson.prev.title)}</span>
      </a>`
    : `<a class="tb-pager-card prev" id="tb-prev-link" href="../index.html">
        <span class="tb-pager-dir">← 返回起点</span>
        <span class="tb-pager-title">教材总门户与学习路线图</span>
      </a>`;

  const nextCard = lesson.next
    ? `<a class="tb-pager-card next" id="tb-next-link" href="${lesson.next.id}.html">
        <span class="tb-pager-dir">下一讲 · 第 ${lesson.next.num} 讲 →</span>
        <span class="tb-pager-title">${escAttr(lesson.next.title)}</span>
      </a>`
    : `<a class="tb-pager-card next" id="tb-next-link" href="../glossary.html">
        <span class="tb-pager-dir">全书通关 · 附录速查 →</span>
        <span class="tb-pager-title">核心术语词典与 56 包地图总表</span>
      </a>`;

  return `
      <footer class="tb-lesson-footer">
        <div class="tb-complete-bar">
          <div>
            <strong style="display:block;font-size:var(--text-base)">完成第 ${lesson.num} 讲学习打卡</strong>
            <span style="font-size:var(--text-xs);color:var(--color-text-secondary)">全部答对上方实战测验将自动打卡；也可手动标记掌握进度（支持 Alt + ← / → 快捷翻页）</span>
          </div>
          <button type="button" class="tb-complete-btn" id="tb-complete-btn">○ 标记本讲已学完掌握</button>
        </div>
        <div class="tb-pager-grid">
          ${prevCard}
          ${nextCard}
        </div>
        <p class="tb-site-colophon">
          DeepSeek Harness 深度交互式架构教材 · ${lesson.volumeNumber} · ${lesson.chapterNumber} · 第 ${lesson.num} / ${lesson.total} 讲
        </p>
      </footer>`;
}

/**
 * 构建单个课节 HTML 文件
 */
function buildLessonPage(lesson) {
  const fragPath = path.join(FRAGMENTS_DIR, `${lesson.id}.html`);
  if (!fs.existsSync(fragPath)) {
    if (isPilot) return false;
    throw new Error(`缺少课节源码片段文件: ${fragPath}`);
  }

  const rawFragment = fs.readFileSync(fragPath, 'utf8').trim();

  const navDotsHtml = [
    { target: 'sec-1', label: '一、概念与隐喻' },
    { target: 'sec-2', label: '二、数据流追踪' },
    { target: 'sec-3', label: '三、核心源码精读' },
    { target: 'sec-4', label: '四、设计理念与测验' }
  ]
    .map(
      (d, idx) =>
        `<button class="nav-dot" data-target="${d.target}" data-tooltip="${d.label}" role="tab" aria-label="第 ${idx + 1} 节：${d.label}"></button>`
    )
    .join('\n          ');

  const repoBadges = (lesson.repoPaths || [])
    .map((p) => `<span class="tb-pill tb-pill-muted">📂 ${escAttr(p)}</span>`)
    .join('\n            ');

  const lessonHeaderBlock = `
      <header class="module-header animate-in">
        <div class="tb-lesson-meta">
          <span class="tb-pill">${escAttr(lesson.volumeNumber)} · ${escAttr(lesson.chapterNumber)}</span>
          ${repoBadges}
        </div>
        <span class="module-number">${lesson.num}</span>
        <h1 class="module-title">${escAttr(lesson.title)}</h1>
        <p class="module-subtitle">${escAttr(lesson.subtitle)}</p>
        <div class="tb-metaphor-banner">
          <span style="font-size:1.35rem">🧭</span>
          <div><strong>本讲核心直觉隐喻：</strong>${escAttr(lesson.metaphor)}</div>
        </div>
      </header>`;

  // 将标准头部注入到第一个 <div class="module-content"> 起始处，将页脚注入到最后一个 </div></section> 闭合前
  const firstContentTag = '<div class="module-content">';
  const firstIdx = rawFragment.indexOf(firstContentTag);
  if (firstIdx === -1) {
    throw new Error(`${lesson.id}.html 缺少 <div class="module-content"> 容器`);
  }

  let bodyModules =
    rawFragment.slice(0, firstIdx + firstContentTag.length) +
    lessonHeaderBlock +
    rawFragment.slice(firstIdx + firstContentTag.length);

  const lastCloseMatch = bodyModules.lastIndexOf('</div>\n</section>');
  const lastCloseAlt = bodyModules.lastIndexOf('</div></section>');
  const insertPos = lastCloseMatch !== -1 ? lastCloseMatch : lastCloseAlt;
  if (insertPos === -1) {
    bodyModules += renderLessonFooter(lesson);
  } else {
    bodyModules = bodyModules.slice(0, insertPos) + renderLessonFooter(lesson) + '\n  ' + bodyModules.slice(insertPos);
  }

  const fullHtml = `${renderDocHead({
    title: `第 ${lesson.num} 讲：${lesson.title} — ${COURSE.title}`,
    basePath: '..',
    accent: lesson.accent,
    accentHover: lesson.accentHover,
    accentLight: lesson.accentLight,
    accentMuted: lesson.accentMuted
  })}
<body class="tb-has-sidebar" data-page-id="${lesson.id}" data-base-path="..">
  <aside class="tb-sidebar" id="tb-sidebar" aria-label="全书课程目录"></aside>
  <div class="tb-backdrop" id="tb-backdrop"></div>

  <nav class="nav" id="nav">
    <div class="progress-bar" id="progress-bar" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
    <div class="nav-inner">
      <div class="tb-nav-left">
        <button type="button" class="tb-sidebar-toggle" id="tb-sidebar-toggle" title="切换目录侧边栏 (快捷键 [)">☰</button>
        <div class="tb-breadcrumbs">
          <a href="../index.html">首页</a>
          <span class="tb-crumb-sep">/</span>
          <span class="tb-crumb-hide-sm">${escAttr(lesson.volumeNumber)}</span>
          <span class="tb-crumb-sep tb-crumb-hide-sm">/</span>
          <span class="tb-crumb-current">第 ${lesson.num} 讲 · ${escAttr(lesson.title)}</span>
        </div>
      </div>
      <div class="nav-dots" id="nav-dots" role="tablist">
        ${navDotsHtml}
      </div>
      <div class="tb-nav-right">
        <button type="button" class="tb-search-trigger" data-open-search>
          <span>🔍 搜索</span>
          <span class="tb-kbd">⌘K</span>
        </button>
        <a class="tb-nav-link tb-crumb-hide-sm" href="../glossary.html">📖 术语表</a>
      </div>
    </div>
  </nav>

  <main id="main">
${bodyModules}
  </main>
</body>
</html>
`;

  fs.writeFileSync(path.join(PAGES_DIR, `${lesson.id}.html`), fullHtml, 'utf8');
  return true;
}

/**
 * 生成门户首页 index.html
 */
function buildIndexPage() {
  const volSectionsHtml = COURSE.volumes
    .map((vol) => {
      const chs = COURSE.chapters.filter((c) => c.volumeId === vol.id);
      const chCards = chs
        .map((ch) => {
          const links = ch.lessons
            .map(
              (l) =>
                `<a href="pages/${l.id}.html"><span style="font-family:var(--font-mono);color:${vol.accent};font-weight:600">${l.num}</span><span>${escAttr(l.title)}</span></a>`
            )
            .join('\n              ');
          return `<div class="tb-ch-card">
            <span class="tb-pill" style="background:${vol.accentLight};color:${vol.accent};margin-bottom:8px">${escAttr(ch.number)}</span>
            <h4>${escAttr(ch.title)}</h4>
            <p style="font-size:var(--text-xs);color:var(--color-text-secondary)">${escAttr(ch.summary)}</p>
            <div class="tb-ch-links">
              ${links}
            </div>
          </div>`;
        })
        .join('\n          ');

      return `<div class="tb-vol-card animate-in" style="border-top:4px solid ${vol.accent}">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
          <div>
            <span class="tb-pill" style="background:${vol.accentLight};color:${vol.accent}">${escAttr(vol.badge)}</span>
            <h2 style="font-family:var(--font-display);font-size:var(--text-2xl);margin-top:8px">${escAttr(vol.number)}：${escAttr(vol.title)}</h2>
          </div>
          <a class="btn btn-primary" style="background:${vol.accent};border-color:${vol.accent};text-decoration:none" href="pages/${chs[0].lessons[0].id}.html">进入本卷首讲 →</a>
        </div>
        <p style="margin-top:8px;color:var(--color-text-secondary);font-size:var(--text-sm)">${escAttr(vol.subtitle)}</p>
        <div class="tb-ch-grid">
          ${chCards}
        </div>
      </div>`;
    })
    .join('\n      ');

  const html = `${renderDocHead({
    title: `${COURSE.title} — 112 页全景源码与设计哲学`,
    basePath: '.',
    accent: '#D94F30',
    accentHover: '#C4432A',
    accentLight: '#FDEEE9',
    accentMuted: '#E8836C'
  })}
<body class="tb-has-sidebar" data-page-id="index" data-base-path=".">
  <aside class="tb-sidebar" id="tb-sidebar" aria-label="全书课程目录"></aside>
  <div class="tb-backdrop" id="tb-backdrop"></div>

  <nav class="nav" id="nav">
    <div class="progress-bar" id="progress-bar" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
    <div class="nav-inner">
      <div class="tb-nav-left">
        <button type="button" class="tb-sidebar-toggle" id="tb-sidebar-toggle" title="切换目录侧边栏 (快捷键 [)">☰</button>
        <div class="tb-breadcrumbs">
          <span class="tb-crumb-current">DeepSeek Harness 深度交互式架构教材 · 总门户</span>
        </div>
      </div>
      <div class="tb-nav-right">
        <button type="button" class="tb-search-trigger" data-open-search>
          <span>🔍 全书搜索</span>
          <span class="tb-kbd">⌘K</span>
        </button>
        <a class="tb-nav-link" href="glossary.html">📖 术语与包地图</a>
      </div>
    </div>
  </nav>

  <main id="main">
    <section class="tb-hero">
      <div class="tb-hero-inner animate-in">
        <span class="tb-pill">全插件 AI 智能体运行底座（Harness）系统教材 · 共 6 卷 18 章 112 页</span>
        <h1 style="font-family:var(--font-display);font-size:var(--text-5xl);font-weight:800;line-height:1.12;margin-top:16px">
          DeepSeek Harness<br>深度交互式架构教材
        </h1>
        <p style="font-size:var(--text-lg);color:var(--color-text-secondary);max-width:760px;margin-top:16px;line-height:1.7">
          专为久别一线编码但追求彻底掌握系统全貌的学习者与技术决策者打造。我们先用生活直觉与端到端<span class="term" data-definition="数据流（Data Flow）指一条输入消息从进入系统开始，依次经过哪些模块处理、转换、落盘并最终返回输出结果的完整传递轨迹。">数据流</span>建立全景地图，再深入真实 TypeScript 源码逐行对照拆解，最终提炼出可迁移的顶尖软件工程与<span class="term" data-definition="代理体验（Agent Experience, 简称 AX）指把 AI 大模型视为软件使用者时，如何设计清晰的工具定义、渐进式上下文与可自愈报错信息的方法论。">代理体验（AX）</span>设计理念。
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:24px">
          <a class="btn btn-primary" style="text-decoration:none;padding:12px 24px;font-size:var(--text-base)" href="pages/p001.html">🚀 从第 001 讲开始系统学习</a>
          <a class="btn" style="text-decoration:none;padding:12px 20px;font-size:var(--text-base)" href="pages/p093.html">🏛️ 直达第六卷：DSH 设计理念篇</a>
          <a class="btn" style="text-decoration:none;padding:12px 20px;font-size:var(--text-base)" href="glossary.html">🗺️ 查阅核心术语与 56 包地图</a>
        </div>

        <div class="tb-hero-stats">
          <div class="tb-stat-card">
            <div class="tb-stat-num">6 卷 18 章</div>
            <div class="tb-stat-label">由浅入深四阶递进教学体系</div>
          </div>
          <div class="tb-stat-card">
            <div class="tb-stat-num">112 页</div>
            <div class="tb-stat-label">110 讲正课 + 总门户 + 术语包地图</div>
          </div>
          <div class="tb-stat-card">
            <div class="tb-stat-num">56 个包组</div>
            <div class="tb-stat-label">100% 源自仓库真实源码原样对照</div>
          </div>
          <div class="tb-stat-card">
            <div class="tb-stat-num" id="home-stat-done">0 / 110</div>
            <div class="tb-stat-label">你的本地已掌握课节进度</div>
          </div>
        </div>
      </div>
    </section>

    <section class="module" id="home-overview" style="min-height:auto;padding-top:var(--space-12)">
      <div class="module-content" style="max-width:1040px">
        <h2 class="screen-heading animate-in">一分钟互动沙盘：一句话在 DeepSeek Harness 里经历了什么？</h2>
        <p class="animate-in">点击下方「下一步」，提前鸟瞰整部教材将带你层层拆解的智能体核心数据闭环：</p>

        <div class="flow-animation animate-in" data-steps='[
          {"highlight":"flow-home-1","label":"第 1 站：用户输入进入收件箱（Inbox），主循环开启新回合（turn/start）并认领消息"},
          {"highlight":"flow-home-2","label":"第 2 站：动态拼装系统提示词分段与锁定的工具清单（ToolStep），结合会话日志推导完整历史","packet":true,"from":"home-1","to":"home-2"},
          {"highlight":"flow-home-3","label":"第 3 站：通过统一 LLM 适配层流式请求大模型，实时向界面推送增量片段并将完整回复定格落盘","packet":true,"from":"home-2","to":"home-3"},
          {"highlight":"flow-home-4","label":"第 4 站：若模型发起工具调用，穿过审批与超时管线，在受限沙盒或远程 SSH 世界安全执行","packet":true,"from":"home-3","to":"home-4"},
          {"highlight":"flow-home-1","label":"第 5 站：工具结果写回只追加会话日志（Session Log），驱动下一步推理直至目标圆满完成","packet":true,"from":"home-4","to":"home-1"}
        ]'>
          <div class="flow-actors">
            <div class="flow-actor" id="flow-home-1">
              <div class="flow-actor-icon">📥</div>
              <span>收件箱与主循环<br>(core/agent-loop)</span>
            </div>
            <div class="flow-actor" id="flow-home-2">
              <div class="flow-actor-icon">📜</div>
              <span>会话账本与提示词<br>(session + prompt)</span>
            </div>
            <div class="flow-actor" id="flow-home-3">
              <div class="flow-actor-icon">🧠</div>
              <span>模型流式适配层<br>(packages/llm)</span>
            </div>
            <div class="flow-actor" id="flow-home-4">
              <div class="flow-actor-icon">🛡️</div>
              <span>工具管线与沙盒世界<br>(tools + sandbox)</span>
            </div>
          </div>
          <div class="flow-packet"></div>
          <div class="flow-step-label">点击下方「下一步」追踪单轮智能体数据流</div>
          <div class="flow-controls">
            <button type="button" class="btn btn-primary flow-next-btn">下一步</button>
            <button type="button" class="btn flow-reset-btn">重新演示</button>
            <span class="flow-progress"></span>
          </div>
        </div>

        <h2 class="screen-heading animate-in" style="margin-top:var(--space-12)">三阶阅读路线推荐</h2>
        <div class="pattern-cards stagger-children">
          <div class="pattern-card animate-in" style="border-top-color:#D94F30">
            <div class="pattern-icon" style="background:#FDEEE9">🌱</div>
            <h4 class="pattern-title">路线 A：久别代码重拾全局（循序通关）</h4>
            <p class="pattern-desc">按第一卷 → 第六卷顺序阅读。先用第 001–018 讲建立零代码数据流心智模型，再顺滑切入核心源码与设计哲学。</p>
          </div>
          <div class="pattern-card animate-in" style="border-top-color:#2A7B9B">
            <div class="pattern-icon" style="background:#E4F2F7">🔬</div>
            <h4 class="pattern-title">路线 B：智能体架构师（核心机制速通）</h4>
            <p class="pattern-desc">精读第一卷第 2–3 章、第二卷全部（Core + LLM + Session）、第三卷第 7 章（执行世界）与第六卷第 16 章（六大第一性原理）。</p>
          </div>
          <div class="pattern-card animate-in" style="border-top-color:#1E6B7B">
            <div class="pattern-icon" style="background:#E3F1F4">🏛️</div>
            <h4 class="pattern-title">路线 C：AI 辅助研发与团队规范主管</h4>
            <p class="pattern-desc">重点研读第一卷第 1 章、第四卷（子智能体与 Goal 长程自治）以及第六卷全卷（防御式模式、AX 设计与 40+ 自动化门禁）。</p>
          </div>
        </div>

        <h2 class="screen-heading animate-in" style="margin-top:var(--space-12)">全书六大分卷完整课表（共 110 讲）</h2>
        ${volSectionsHtml}
      </div>
    </section>
  </main>
</body>
</html>
`;

  fs.writeFileSync(path.join(COURSE_ROOT, 'index.html'), html, 'utf8');
}

/**
 * 生成核心术语词典与 56 包地图页 glossary.html
 */
function buildGlossaryPage() {
  const glossaryCards = COURSE.glossary
    .map(
      (g) => `<div class="pattern-card glossary-item" data-search="${escAttr((g.term + ' ' + g.category + ' ' + g.def).toLowerCase())}">
        <span class="tb-pill" style="margin-bottom:8px">${escAttr(g.category)}</span>
        <h4 class="pattern-title">${escAttr(g.term)}</h4>
        <p class="pattern-desc">${escAttr(g.def)}</p>
      </div>`
    )
    .join('\n          ');

  // 汇总每个仓库目录对应的课节索引
  const pkgMap = new Map();
  COURSE.lessons.forEach((l) => {
    (l.repoPaths || []).forEach((rp) => {
      const group = rp.split('/').slice(0, 2).join('/');
      if (!pkgMap.has(group)) pkgMap.set(group, []);
      pkgMap.get(group).push(l);
    });
  });

  const pkgRows = Array.from(pkgMap.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([group, lessons]) => {
      const uniqueLessons = Array.from(new Map(lessons.map((x) => [x.id, x])).values());
      const links = uniqueLessons
        .map((l) => `<a href="pages/${l.id}.html" style="color:var(--color-accent);text-decoration:none;font-weight:600;margin-right:10px">[${l.num}] ${escAttr(l.title.split('：')[0])}</a>`)
        .join(' ');
      return `<div class="badge-item glossary-pkg-row" data-search="${escAttr((group + ' ' + uniqueLessons.map((x) => x.title).join(' ')).toLowerCase())}">
        <code class="badge-code">${escAttr(group)}</code>
        <span class="badge-desc">${links}</span>
      </div>`;
    })
    .join('\n          ');

  const html = `${renderDocHead({
    title: `核心术语词典与仓库包地图 — ${COURSE.title}`,
    basePath: '.',
    accent: '#1E6B7B',
    accentHover: '#16525F',
    accentLight: '#E3F1F4',
    accentMuted: '#5299A8'
  })}
<body class="tb-has-sidebar" data-page-id="glossary" data-base-path=".">
  <aside class="tb-sidebar" id="tb-sidebar" aria-label="全书课程目录"></aside>
  <div class="tb-backdrop" id="tb-backdrop"></div>

  <nav class="nav" id="nav">
    <div class="progress-bar" id="progress-bar" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"></div>
    <div class="nav-inner">
      <div class="tb-nav-left">
        <button type="button" class="tb-sidebar-toggle" id="tb-sidebar-toggle" title="切换目录侧边栏 (快捷键 [)">☰</button>
        <div class="tb-breadcrumbs">
          <a href="index.html">首页</a>
          <span class="tb-crumb-sep">/</span>
          <span class="tb-crumb-current">核心术语词典与仓库源码地图</span>
        </div>
      </div>
      <div class="tb-nav-right">
        <button type="button" class="tb-search-trigger" data-open-search>
          <span>🔍 全书搜索</span>
          <span class="tb-kbd">⌘K</span>
        </button>
        <a class="tb-nav-link" href="pages/p001.html">🚀 第 001 讲</a>
      </div>
    </div>
  </nav>

  <main id="main">
    <section class="module" style="min-height:auto">
      <div class="module-content" style="max-width:980px">
        <header class="module-header animate-in">
          <span class="tb-pill">附录速查手册 · 第 112 页</span>
          <h1 class="module-title" style="margin-top:10px">全书核心术语词典与源码包地图</h1>
          <p class="module-subtitle">随时检索 DeepSeek Harness 的专有工程词汇大白话解释，或按仓库目录反查对应的精读课节。</p>
        </header>

        <div style="margin-bottom:var(--space-8)">
          <input type="search" id="glossary-filter" placeholder="输入关键词实时筛选术语或仓库目录（如 Seam、Waterfall、sandbox、typert）..."
                 style="width:100%;padding:14px 18px;border-radius:var(--radius-md);border:2px solid var(--color-border);font-size:var(--text-base);background:var(--color-surface);outline:none"
                 oninput="(function(v){var q=v.trim().toLowerCase();document.querySelectorAll('.glossary-item,.glossary-pkg-row').forEach(function(el){el.style.display=(!q||el.dataset.search.includes(q))?'':'none';});})(this.value)">
        </div>

        <h2 class="screen-heading">一、核心架构术语大白话速查（${COURSE.glossary.length} 条基石词条）</h2>
        <div class="pattern-cards">
          ${glossaryCards}
        </div>

        <h2 class="screen-heading" style="margin-top:var(--space-12)">二、仓库源码目录 → 对应精读课节双向索引</h2>
        <div class="badge-list">
          ${pkgRows}
        </div>
      </div>
    </section>
  </main>
</body>
</html>
`;

  fs.writeFileSync(path.join(COURSE_ROOT, 'glossary.html'), html, 'utf8');
}

buildIndexPage();
buildGlossaryPage();

let builtCount = 0;
for (const lesson of COURSE.lessons) {
  if (buildLessonPage(lesson)) builtCount++;
}

console.log(`[build-site] 构建完成: index.html + glossary.html + ${builtCount}/${COURSE.lessons.length} 个课节页面 (共 ${builtCount + 2} 页)`);
