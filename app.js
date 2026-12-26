(() => {
  const archive = window.GFG_ARCHIVE;
  const problems = archive.problems;
  const stats = archive.stats;
  const REVIEW_KEY = 'gfg_vault_reviewed_v1';
  const THEME_KEY = 'gfg_vault_theme_v1';

  const state = {
    query: '',
    diff: 'All',
    lang: 'All',
    openId: null,
    reviewed: new Set(loadReviewed()),
  };

  function loadReviewed() {
    try {
      const parsed = JSON.parse(localStorage.getItem(REVIEW_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  }
  function saveReviewed() {
    try { localStorage.setItem(REVIEW_KEY, JSON.stringify([...state.reviewed])); } catch {}
  }
  function esc(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function initTheme() {
    try {
      if (localStorage.getItem(THEME_KEY) === 'dark') document.documentElement.dataset.theme = 'dark';
    } catch {}
    document.getElementById('theme-toggle').addEventListener('click', () => {
      const dark = document.documentElement.dataset.theme === 'dark';
      if (dark) delete document.documentElement.dataset.theme;
      else document.documentElement.dataset.theme = 'dark';
      try { localStorage.setItem(THEME_KEY, dark ? 'light' : 'dark'); } catch {}
    });
  }

  function initSummary() {
    document.getElementById('sub-line').textContent = `${stats.totalProblems} problems · ${stats.totalSolutions} solutions`;
    const langs = Object.entries(stats.langCounts).sort((a, b) => b[1] - a[1]);
    document.getElementById('summary-row').innerHTML = `
      <strong>${stats.diffCounts.Basic}</strong> Basic
      · <strong>${stats.diffCounts.Easy}</strong> Easy
      · <strong>${stats.diffCounts.Medium}</strong> Medium
      · <strong>${stats.diffCounts.Hard}</strong> Hard
      ${langs.map(([l, c]) => `<span class="lang-tag">${esc(l)}: ${c}</span>`).join('')}
    `;
    document.getElementById('lang-filter').innerHTML = `<option value="All">All languages</option>` +
      langs.map(([l, c]) => `<option value="${esc(l)}">${esc(l)} (${c})</option>`).join('');
  }

  function filtered() {
    const q = state.query.trim().toLowerCase();
    return problems.filter((p) => {
      if (state.diff !== 'All' && p.difficulty !== state.diff) return false;
      if (state.lang !== 'All' && !p.solutions.some((s) => s.language === state.lang)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.difficulty.toLowerCase().includes(q) ||
        p.solutions.some((s) => s.language.toLowerCase().includes(q) || s.code.toLowerCase().includes(q))
      );
    });
  }

  function renderChips() {
    const el = document.getElementById('diff-chips');
    el.innerHTML = ['All', 'Basic', 'Easy', 'Medium', 'Hard'].map((d) =>
      `<button type="button" class="chip${state.diff === d ? ' active' : ''}" data-diff="${d}" role="tab" aria-selected="${state.diff === d}">${d}</button>`
    ).join('');
    el.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => { state.diff = btn.dataset.diff; render(); });
    });
  }

  function renderGrid(items) {
    const grid = document.getElementById('card-grid');
    if (!items.length) {
      grid.innerHTML = `<div class="empty-state">No solutions match your filters. <button type="button" class="btn" id="clear-btn">Reset</button></div>`;
      document.getElementById('clear-btn')?.addEventListener('click', () => {
        state.query = ''; state.diff = 'All'; state.lang = 'All';
        document.getElementById('search-input').value = '';
        document.getElementById('lang-filter').value = 'All';
        render();
      });
      return;
    }

    grid.innerHTML = items.map((p) => {
      const sol = p.solutions[0];
      const done = state.reviewed.has(p.id);
      return `
        <button type="button" class="card" data-id="${esc(p.id)}">
          <div class="card-top">
            <span class="badge b-${esc(p.difficulty)}">${esc(p.difficulty)}</span>
            <span class="card-lang">${esc(sol ? sol.language : '')}</span>
          </div>
          <h3>${esc(p.title)}</h3>
          <div class="card-foot">
            <span>${done ? '✓ Reviewed' : 'Open solution'}</span>
            <span>→</span>
          </div>
        </button>`;
    }).join('');

    grid.querySelectorAll('.card').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.id));
    });
  }

  function openModal(id) {
    state.openId = id;
    const items = filtered();
    const idx = items.findIndex((p) => p.id === id);
    const p = items[idx] || problems.find((x) => x.id === id);
    if (!p) return;
    const sol = p.solutions[0];
    const done = state.reviewed.has(p.id);

    const diffEl = document.getElementById('modal-diff');
    diffEl.className = `badge b-${p.difficulty}`;
    diffEl.textContent = p.difficulty;
    document.getElementById('modal-title').textContent = p.title;
    document.getElementById('modal-path').textContent = sol ? sol.path : p.folderPath;
    document.getElementById('modal-statement').textContent = p.statementPreview || 'Problem statement stored in repository README.';
    document.getElementById('modal-lang').textContent = sol ? `${sol.language} · ${sol.filename}` : '';
    document.getElementById('modal-code').textContent = sol ? sol.code : '';
    document.getElementById('modal-review').textContent = done ? 'Unmark reviewed' : 'Mark reviewed';

    const link = document.getElementById('modal-link');
    if (p.url) { link.href = p.url; link.style.display = 'inline-block'; }
    else { link.style.display = 'none'; }

    const prevBtn = document.getElementById('modal-prev');
    const nextBtn = document.getElementById('modal-next');
    prevBtn.disabled = idx <= 0;
    nextBtn.disabled = idx < 0 || idx >= items.length - 1;
    prevBtn.onclick = () => { if (idx > 0) openModal(items[idx - 1].id); };
    nextBtn.onclick = () => { if (idx < items.length - 1) openModal(items[idx + 1].id); };

    document.getElementById('modal-backdrop').hidden = false;
  }

  function closeModal() {
    state.openId = null;
    document.getElementById('modal-backdrop').hidden = true;
  }

  function renderBadge() {
    const count = problems.filter((p) => state.reviewed.has(p.id)).length;
    document.getElementById('solved-badge').textContent = `${count} / ${stats.totalProblems} reviewed`;
  }

  function render() {
    renderBadge();
    renderChips();
    renderGrid(filtered());
  }

  document.getElementById('search-input').addEventListener('input', (e) => { state.query = e.target.value; render(); });
  document.getElementById('lang-filter').addEventListener('change', (e) => { state.lang = e.target.value; render(); });
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-backdrop').addEventListener('click', (e) => { if (e.target.id === 'modal-backdrop') closeModal(); });
  document.getElementById('modal-review').addEventListener('click', () => {
    if (!state.openId) return;
    if (state.reviewed.has(state.openId)) state.reviewed.delete(state.openId);
    else state.reviewed.add(state.openId);
    saveReviewed();
    render();
    openModal(state.openId);
  });
  document.getElementById('modal-copy').addEventListener('click', async () => {
    const code = document.getElementById('modal-code').textContent;
    const btn = document.getElementById('modal-copy');
    try {
      await navigator.clipboard.writeText(code);
      btn.textContent = 'Copied';
      setTimeout(() => { btn.textContent = 'Copy code'; }, 1300);
    } catch { btn.textContent = 'Copy manually'; }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.openId) { closeModal(); return; }
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (e.key === '/') { e.preventDefault(); document.getElementById('search-input').focus(); }
  });

  initTheme();
  initSummary();
  render();
})();
