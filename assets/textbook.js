/**
 * DeepSeek Harness 深度交互式架构教材 — 多页教材外壳与交互增强引擎
 *
 * 在不改动原版 main.js 的前提下提供：
 * 1. 全书 6 卷 18 章 110 讲可折叠目录侧边栏动态挂载与当前位置自动滚动聚焦
 * 2. LocalStorage 阅读完成度与测验通关状态持久化
 * 3. 原版 Quiz / DnD / Bug Challenge 中文反馈增强
 * 4. Cmd/Ctrl + K 全书毫秒级搜索弹窗
 * 5. 跨页键盘快捷键 (Alt + ArrowLeft / ArrowRight) 与源码一键复制
 */
(function () {
  'use strict';

  const COURSE = window.DSH_COURSE;
  if (!COURSE) return;

  const STORAGE_KEY = 'dsh_course_completed_v1';
  const SIDEBAR_PREF_KEY = 'dsh_course_sidebar_collapsed_v1';

  const pageMeta = document.body.dataset;
  const currentPageId = pageMeta.pageId || 'index';
  const basePath = pageMeta.basePath || '.';

  function loadCompletedSet() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch (_err) {
      return new Set();
    }
  }

  function saveCompletedSet(set) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
    } catch (_err) {
      // 忽略隐私模式配额限制
    }
  }

  const completedSet = loadCompletedSet();

  function lessonHref(lessonId) {
    return basePath + '/pages/' + lessonId + '.html';
  }

  function rootHref(file) {
    return basePath + '/' + file;
  }

  /* ── 1. 渲染并挂载左侧全书目录栏 ────────────────────────────── */
  function mountSidebar() {
    const sidebarHost = document.getElementById('tb-sidebar');
    if (!sidebarHost) return;

    const doneCount = completedSet.size;
    const pct = Math.round((doneCount / COURSE.totalLessons) * 100);

    let navHtml = '';
    COURSE.volumes.forEach((vol) => {
      const volChapters = COURSE.chapters.filter((c) => c.volumeId === vol.id);
      navHtml += '<div class="tb-vol-group">';
      navHtml +=
        '<div class="tb-vol-heading">' +
        '<span class="tb-vol-dot" style="background:' + vol.accent + '"></span>' +
        '<span>' + vol.number + ' · ' + vol.title.split('：')[0] + '</span>' +
        '</div>';

      volChapters.forEach((ch) => {
        const hasActive = ch.lessons.some((l) => l.id === currentPageId);
        const openAttr = hasActive || (currentPageId === 'index' && ch.id === 'ch-01') ? ' open' : '';
        navHtml += '<details class="tb-ch-details"' + openAttr + '>';
        navHtml +=
          '<summary class="tb-ch-summary">' +
          '<span>' + ch.number + ' ' + ch.title + '</span>' +
          '<span class="tb-ch-arrow">▶</span>' +
          '</summary>';
        navHtml += '<div class="tb-lesson-list">';
        ch.lessons.forEach((lesson) => {
          const isActive = lesson.id === currentPageId;
          const isDone = completedSet.has(lesson.id);
          navHtml +=
            '<a class="tb-lesson-item' + (isActive ? ' active' : '') + '" ' +
            'data-lesson-link="' + lesson.id + '" ' +
            'href="' + lessonHref(lesson.id) + '">' +
            '<span class="tb-lesson-num">' + lesson.num + '</span>' +
            '<span>' + lesson.title + '</span>' +
            '<span class="tb-lesson-check" data-check-for="' + lesson.id + '">' + (isDone ? '✓' : '') + '</span>' +
            '</a>';
        });
        navHtml += '</div></details>';
      });

      navHtml += '</div>';
    });

    sidebarHost.innerHTML =
      '<div class="tb-sidebar-header">' +
      '<a class="tb-brand" href="' + rootHref('index.html') + '">' +
      '<span class="tb-brand-badge">DSH</span>' +
      '<span>DeepSeek Harness<br><small style="font-weight:500;font-size:11px;color:var(--color-text-muted)">深度交互式架构教材 · 110讲</small></span>' +
      '</a>' +
      '<div class="tb-overall-progress">' +
      '<div class="tb-overall-meta">' +
      '<span id="tb-progress-text">已掌握 ' + doneCount + ' / ' + COURSE.totalLessons + ' 讲</span>' +
      '<span id="tb-progress-pct">' + pct + '%</span>' +
      '</div>' +
      '<div class="tb-overall-track"><div class="tb-overall-fill" id="tb-progress-fill" style="width:' + pct + '%"></div></div>' +
      '</div>' +
      '</div>' +
      '<div class="tb-sidebar-scroll" id="tb-sidebar-scroll">' +
      '<div style="display:flex;gap:6px;padding:4px 6px 10px">' +
      '<a class="tb-nav-link" style="flex:1;justify-content:center" href="' + rootHref('index.html') + '">🏠 教材总目录</a>' +
      '<a class="tb-nav-link" style="flex:1;justify-content:center" href="' + rootHref('glossary.html') + '">📖 术语与包地图</a>' +
      '</div>' +
      navHtml +
      '</div>';

    // 恢复桌面端折叠偏好
    try {
      if (window.innerWidth > 960 && localStorage.getItem(SIDEBAR_PREF_KEY) === '1') {
        document.body.classList.add('tb-sidebar-collapsed');
      }
    } catch (_err) {}

    // 将当前激活项滚动到侧边栏可视区域中间
    const activeEl = sidebarHost.querySelector('.tb-lesson-item.active');
    if (activeEl) {
      requestAnimationFrame(() => {
        activeEl.scrollIntoView({ block: 'center', behavior: 'instant' });
      });
    }
  }

  function refreshProgressUI() {
    const doneCount = completedSet.size;
    const pct = Math.round((doneCount / COURSE.totalLessons) * 100);
    const textEl = document.getElementById('tb-progress-text');
    const pctEl = document.getElementById('tb-progress-pct');
    const fillEl = document.getElementById('tb-progress-fill');
    if (textEl) textEl.textContent = '已掌握 ' + doneCount + ' / ' + COURSE.totalLessons + ' 讲';
    if (pctEl) pctEl.textContent = pct + '%';
    if (fillEl) fillEl.style.width = pct + '%';

    document.querySelectorAll('[data-check-for]').forEach((el) => {
      const id = el.getAttribute('data-check-for');
      el.textContent = completedSet.has(id) ? '✓' : '';
    });

    const homeDoneEl = document.getElementById('home-stat-done');
    if (homeDoneEl) homeDoneEl.textContent = doneCount + ' / ' + COURSE.totalLessons;

    const completeBtn = document.getElementById('tb-complete-btn');
    if (completeBtn && currentPageId.startsWith('p')) {
      const done = completedSet.has(currentPageId);
      completeBtn.classList.toggle('completed', done);
      completeBtn.textContent = done ? '✓ 本讲已标记为掌握（点击取消）' : '○ 标记本讲已学完掌握';
    }
  }

  /* ── 2. 侧边栏开关绑定 ──────────────────────────────────────── */
  function bindSidebarToggle() {
    const toggleBtn = document.getElementById('tb-sidebar-toggle');
    const backdrop = document.getElementById('tb-backdrop');

    function toggle() {
      if (window.innerWidth <= 960) {
        document.body.classList.toggle('tb-mobile-drawer-open');
      } else {
        const collapsed = document.body.classList.toggle('tb-sidebar-collapsed');
        try {
          localStorage.setItem(SIDEBAR_PREF_KEY, collapsed ? '1' : '0');
        } catch (_err) {}
      }
    }

    if (toggleBtn) toggleBtn.addEventListener('click', toggle);
    if (backdrop) {
      backdrop.addEventListener('click', () => {
        document.body.classList.remove('tb-mobile-drawer-open');
      });
    }

    document.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === '[' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        toggle();
      }
    });
  }

  /* ── 3. 完成状态打卡与原版交互引擎中文增强 ─────────────────── */
  function enhanceEngines() {
    const completeBtn = document.getElementById('tb-complete-btn');
    if (completeBtn && currentPageId.startsWith('p')) {
      completeBtn.addEventListener('click', () => {
        if (completedSet.has(currentPageId)) {
          completedSet.delete(currentPageId);
        } else {
          completedSet.add(currentPageId);
        }
        saveCompletedSet(completedSet);
        refreshProgressUI();
      });
    }

    // 包装原版 checkQuiz：将前缀徽章本地化为地道中文，并在全对时自动打卡本讲
    const origCheckQuiz = window.checkQuiz;
    if (typeof origCheckQuiz === 'function') {
      window.checkQuiz = function (containerId) {
        origCheckQuiz(containerId);
        const container = document.getElementById(containerId);
        if (!container) return;
        let allCorrect = true;
        const blocks = container.querySelectorAll('.quiz-question-block');
        blocks.forEach((q) => {
          const fb = q.querySelector('.quiz-feedback');
          if (!fb) return;
          if (fb.textContent === 'Pick an answer first!') {
            fb.textContent = '请先选择一个选项，再点击核对答案！';
            allCorrect = false;
          } else if (fb.innerHTML.startsWith('<strong>Exactly!</strong> ')) {
            fb.innerHTML = fb.innerHTML.replace('<strong>Exactly!</strong> ', '<strong>回答正确！</strong> ');
          } else if (fb.innerHTML.startsWith('<strong>Not quite.</strong> ')) {
            fb.innerHTML = fb.innerHTML.replace('<strong>Not quite.</strong> ', '<strong>思路校准：</strong> ');
            allCorrect = false;
          } else {
            allCorrect = false;
          }
        });
        if (blocks.length > 0 && allCorrect && currentPageId.startsWith('p')) {
          completedSet.add(currentPageId);
          saveCompletedSet(completedSet);
          refreshProgressUI();
        }
      };
    }

    // 包装原版 resetDnD：保持中文占位提示
    const origResetDnD = window.resetDnD;
    if (typeof origResetDnD === 'function') {
      window.resetDnD = function (containerId) {
        origResetDnD(containerId);
        const container = document.getElementById(containerId);
        if (!container) return;
        container.querySelectorAll('.dnd-zone-target').forEach((t) => {
          if (t.textContent === 'Drop here') t.textContent = '将上方标签拖放到此处';
        });
      };
    }

    // 包装原版 checkBugLine：汉化成功提示前缀
    const origCheckBugLine = window.checkBugLine;
    if (typeof origCheckBugLine === 'function') {
      window.checkBugLine = function (el, isCorrect) {
        origCheckBugLine(el, isCorrect);
        const challenge = el.closest('.bug-challenge');
        const fb = challenge && challenge.querySelector('.bug-feedback');
        if (fb && fb.innerHTML.startsWith('<strong>Found it!</strong> ')) {
          fb.innerHTML = fb.innerHTML.replace('<strong>Found it!</strong> ', '<strong>精准定位！</strong> ');
        }
      };
    }

    // 源码一键复制按钮
    document.querySelectorAll('.tb-copy-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const header = btn.closest('.tb-source-header');
        const block = header && header.nextElementSibling;
        const codeEl = block && block.querySelector('.translation-code code');
        if (!codeEl) return;
        navigator.clipboard.writeText(codeEl.innerText.trim()).then(() => {
          const old = btn.textContent;
          btn.textContent = '已复制 ✓';
          setTimeout(() => { btn.textContent = old; }, 1400);
        });
      });
    });

    // 修复快速跳读或锚点直达时中间 .animate-in 保持 opacity:0 的问题
    function revealPassedAndVisible() {
      const cutoff = window.innerHeight * 1.05;
      document.querySelectorAll('.animate-in:not(.visible)').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= cutoff) {
          el.classList.add('visible');
        }
      });
    }
    window.addEventListener('scroll', () => requestAnimationFrame(revealPassedAndVisible), { passive: true });
    window.addEventListener('hashchange', () => setTimeout(revealPassedAndVisible, 60));
    document.querySelectorAll('.nav-dot').forEach((dot) => {
      dot.addEventListener('click', () => setTimeout(revealPassedAndVisible, 350));
    });
    revealPassedAndVisible();

    // 修复桌面端鼠标移入 .term 已触发 hover 显示后、再点击反而把气泡关掉的冲突，提供稳定的钉住气泡体验
    let pinnedTip = null;
    function unpinTip() {
      if (pinnedTip) {
        pinnedTip.remove();
        pinnedTip = null;
      }
      document.querySelectorAll('.term.active').forEach((t) => t.classList.remove('active'));
    }

    document.querySelectorAll('.term').forEach((term) => {
      term.addEventListener(
        'click',
        (e) => {
          e.stopPropagation();
          e.stopImmediatePropagation();
          const def = term.getAttribute('data-definition');
          if (!def) return;
          const wasActive = term.classList.contains('active');
          unpinTip();
          // 清理原版 hover 可能残留的气泡，避免双层重叠
          document.querySelectorAll('body > .term-tooltip').forEach((el) => el.remove());
          if (wasActive) return;

          term.classList.add('active');
          const tip = document.createElement('span');
          tip.className = 'term-tooltip visible';
          tip.textContent = def;
          const rect = term.getBoundingClientRect();
          const tipWidth = Math.min(340, Math.max(220, window.innerWidth * 0.8));
          let left = rect.left + rect.width / 2 - tipWidth / 2;
          left = Math.max(8, Math.min(left, window.innerWidth - tipWidth - 8));
          tip.style.left = left + 'px';
          tip.style.width = tipWidth + 'px';
          document.body.appendChild(tip);
          const tipHeight = tip.offsetHeight;
          if (rect.top - tipHeight - 12 < 0) {
            tip.style.top = rect.bottom + 8 + 'px';
            tip.classList.add('flip');
          } else {
            tip.style.top = rect.top - tipHeight - 8 + 'px';
          }
          pinnedTip = tip;
        },
        true
      );
    });

    document.addEventListener('click', unpinTip);
    window.addEventListener('scroll', unpinTip, { passive: true });
  }

  /* ── 4. 全书即时搜索弹窗 (Cmd/Ctrl + K) ────────────────────── */
  function initSearchModal() {
    const modal = document.createElement('div');
    modal.className = 'tb-search-modal';
    modal.id = 'tb-search-modal';
    modal.innerHTML =
      '<div class="tb-search-dialog" role="dialog" aria-label="全书搜索">' +
      '<div class="tb-search-input-wrap">' +
      '<span>🔍</span>' +
      '<input type="text" class="tb-search-input" id="tb-search-input" placeholder="搜索讲号、概念、包名或源码路径（如 agent-loop、瀑布流、沙盒、AX）..." autocomplete="off">' +
      '<span class="tb-kbd">ESC</span>' +
      '</div>' +
      '<div class="tb-search-results" id="tb-search-results"></div>' +
      '</div>';
    document.body.appendChild(modal);

    const input = document.getElementById('tb-search-input');
    const resultsEl = document.getElementById('tb-search-results');

    function renderHits(query) {
      const q = query.trim().toLowerCase();
      const hits = [];

      COURSE.lessons.forEach((l) => {
        const hay = [l.num, l.title, l.subtitle, l.metaphor, l.chapterTitle, ...(l.tags || []), ...(l.repoPaths || [])]
          .join(' ')
          .toLowerCase();
        if (!q || hay.includes(q)) {
          hits.push({
            href: lessonHref(l.id),
            badge: '第 ' + l.num + ' 讲',
            title: l.title,
            sub: l.volumeNumber + ' · ' + l.chapterNumber + ' — ' + l.subtitle
          });
        }
      });

      if (q) {
        COURSE.glossary.forEach((g) => {
          if ((g.term + ' ' + g.def + ' ' + g.category).toLowerCase().includes(q)) {
            hits.push({
              href: rootHref('glossary.html'),
              badge: '核心术语',
              title: g.term,
              sub: g.def
            });
          }
        });
      }

      const topHits = hits.slice(0, 24);
      if (topHits.length === 0) {
        resultsEl.innerHTML = '<div style="padding:24px;text-align:center;color:var(--color-text-muted);font-size:14px">未找到匹配课节，换个关键词试试（如 Cordis、Session、SSH、Typert）</div>';
        return;
      }

      resultsEl.innerHTML = topHits
        .map(
          (h, idx) =>
            '<a class="tb-search-hit' + (idx === 0 ? ' focused' : '') + '" href="' + h.href + '">' +
            '<div class="tb-search-hit-top">' +
            '<span class="tb-pill" style="font-size:11px;padding:1px 8px">' + h.badge + '</span>' +
            '<span>' + h.title + '</span>' +
            '</div>' +
            '<div class="tb-search-hit-sub">' + h.sub + '</div>' +
            '</a>'
        )
        .join('');
    }

    function openSearch() {
      modal.classList.add('open');
      renderHits(input.value);
      requestAnimationFrame(() => input.focus());
    }

    function closeSearch() {
      modal.classList.remove('open');
    }

    document.querySelectorAll('[data-open-search]').forEach((btn) => {
      btn.addEventListener('click', openSearch);
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeSearch();
    });

    input.addEventListener('input', () => renderHits(input.value));

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const first = resultsEl.querySelector('.tb-search-hit');
        if (first) window.location.href = first.getAttribute('href');
      } else if (e.key === 'Escape') {
        closeSearch();
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        modal.classList.contains('open') ? closeSearch() : openSearch();
      } else if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeSearch();
      } else if (e.altKey && e.key === 'ArrowLeft') {
        const prevLink = document.getElementById('tb-prev-link');
        if (prevLink) window.location.href = prevLink.getAttribute('href');
      } else if (e.altKey && e.key === 'ArrowRight') {
        const nextLink = document.getElementById('tb-next-link');
        if (nextLink) window.location.href = nextLink.getAttribute('href');
      }
    });
  }

  mountSidebar();
  bindSidebarToggle();
  enhanceEngines();
  refreshProgressUI();
  initSearchModal();
})();
