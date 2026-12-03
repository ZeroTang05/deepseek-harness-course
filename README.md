# DeepSeek Harness 深度交互式架构教材

一套基于 `codebase-to-course` 设计系统与交互引擎构建的 **112 页多文件静态 HTML 在线教材**，系统剖析 DeepSeek Harness（全插件 AI 智能体运行底座）的核心概念、端到端数据流、56 个包分组真实源码实现以及工程设计理念。

## 项目结构

- `index.html`：教材总门户首页（学习路线、互动数据流沙盘、6 卷 18 章总目录）
- `glossary.html`：全书核心术语大白话词典与源码目录双向索引地图
- `pages/p001.html` ~ `pages/p110.html`：110 讲独立交互式课节页面（每页含概念隐喻、数据流交互演示、真实源码逐行中文翻译、设计哲学剖析与情境测验）
- `assets/`：零跨域静态资源（`styles.css`、`textbook.css`、`course-manifest.js`、`main.js`、`textbook.js`）
- `_build/`：静态组装脚本 `build-site.mjs`、源片段目录 `raw-fragments/` 与自动化质检门禁 `verify_course.py`、`deep_audit.py`

## 本地打开与预览

### 方式一：本地静态服务器（推荐）
```bash
npx serve .
# 或使用 Python 内置 HTTP 服务：
python3 -m http.server 8080
```
随后在浏览器访问 `http://localhost:8080`。

### 方式二：直接离线打开
所有目录数据通过 `<script src=".../course-manifest.js">` 加载，无跨域请求限制，直接在文件管理器中双击 `index.html` 即可在浏览器中完整运行侧边栏导航、全书搜索（`⌘K` / `Ctrl+K`）、动画、测验与进度保存。

## 发布到线上（静态托管）

本项目是零运行时依赖的标准静态站点，可直接发布至任意静态网站托管平台：

- **Vercel**：运行 `vercel deploy --prod`，或在 Vercel 控制台直接导入本 GitHub 仓库
- **Cloudflare Pages**：运行 `npx wrangler pages deploy .`
- **GitHub Pages / Netlify / Nginx**：将仓库根目录作为静态根目录直接托管即可
