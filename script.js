const projects = [
  {
    name: '星星晚安｜Star Game', method: 'AI 程式代理開發', methodKey: '代理', methodClass: 'agent',
    summary: '嘗試使用 Codex 進行 AI 程式代理開發的簡單小遊戲，由作者進行測試與調整。',
    skills: ['HTML','CSS','JavaScript'], tool: 'OpenAI Codex', images: ['star-game.webp'], caption: '星星晚安遊戲畫面',
    github: 'https://github.com/a892842486/StarGame', demo: 'https://a892842486.github.io/StarGame/', demoLabel: '直接玩'
  },
  {
    name: '富甲天下3｜骰子賭場 Web 復刻', method: 'AI 程式代理開發', methodKey: '代理', methodClass: 'agent',
    summary: '以經典遊戲《富甲天下3》的骰子賭場為主題，使用 Codex 協助重新撰寫遊戲程式，製作成可透過瀏覽器遊玩的 Web 版本。非官方、非商業性的個人復刻作品。',
    skills: ['HTML','CSS','JavaScript'], tool: 'OpenAI Codex', images: ['fujia-casino.webp'], caption: '富甲天下3骰子賭場畫面',
    github: 'https://github.com/a892842486/fujia-casino', demo: 'https://a892842486.github.io/fujia-casino/web/', demoLabel: '直接玩'
  },
  {
    name: '日常手帖', method: 'AI 對話協作開發', methodKey: '對話', methodClass: 'chat',
    summary: '以 React、TypeScript 與 Tauri 開發的跨平台個人生產力工具，整合番茄鐘、每日打卡、代辦、便籤與行事曆。',
    skills: ['React','TypeScript','Tauri','Vite','Tailwind CSS'],
    images: ['01-daily-workspace-calendar.webp','02-daily-workspace-countdown.webp','03-daily-workspace-free-notes.webp','04-daily-workspace-pomodoro.webp','05-daily-workspace-record.webp','06-daily-workspace-settings.webp','07-daily-workspace-stopwatch.webp','08-daily-workspace-workspace.webp','09-daily-workspace-backup.webp'],
    caption: 'Calendar', github: 'https://github.com/a892842486/daily-workspace', demo: 'https://a892842486.github.io/daily-workspace/', demoLabel: '開始使用'
  },
  {
    name: 'Video Downloader', method: 'AI 對話協作開發', methodKey: '對話', methodClass: 'chat',
    summary: '使用 Chrome Extension 與 Python 開發的影片下載工具，透過 Native Messaging 整合 yt-dlp 與 FFmpeg。',
    skills: ['JavaScript','Python','Chrome Extension','yt-dlp','FFmpeg'],
    images: ['01-video-downloader-preview.jpg'], caption: 'Video Downloader Overview', github: 'https://github.com/a892842486/video-downloader'
  },
  {
    name: 'MkDocs Shared Notes', method: 'AI 對話協作開發', methodKey: '對話', methodClass: 'chat',
    summary: '以 MkDocs Material 建立並部署至 GitHub Pages 的個人筆記網站，整理程式、工具與生活知識。',
    skills: ['MkDocs','CSS','JavaScript'],
    images: ['01-mkdocs-shared-notes-home.jpg','02-mkdocs-shared-notes-dark-mode.jpg'], caption: 'Shared Notes Home Page',
    github: 'https://github.com/a892842486/shared-notes', demo: 'https://a892842486.github.io/shared-notes/'
  },
  {
    name: 'Reading Blog', method: 'AI 對話協作開發', methodKey: '對話', methodClass: 'chat',
    summary: 'Bamu Portfolio 延伸的閱讀文章功能，包含書籍搜尋、閱讀紀錄、多圖管理與資料備份還原；不是獨立的 Rails 專案。',
    skills: ['Ruby on Rails','JavaScript','Tailwind CSS','PostgreSQL','Stimulus'],
    images: ['01-reading-blog-index.png','02-reading-blog-details.png','03-reading-blog-search.png','04-reading-blog-management.png','05-reading-blog-dark-mode.png'], caption: 'Reading Blog Index', github: 'https://github.com/a892842486/bamu-portfolio', readingUrl: 'https://bamu-portfolio.onrender.com/readings', readingLabel: '閱讀網站', extension: true
  },
  {
    name: 'Bamu Portfolio', method: 'AI 對話協作開發', methodKey: '對話', methodClass: 'chat',
    summary: '使用 Ruby on Rails 開發的個人介紹網站，後續增加深色模式切換與 Reading Blog 閱讀文章功能。',
    skills: ['Ruby on Rails'],
    images: ['01-bamu-portfolio-home.png','02-bamu-portfolio-about.png','03-bamu-portfolio-my-projects.png','04-bamu-portfolio-project.png','05-bamu-portfolio-contact-me.png','06-bamu-portfolio-admin-projects.png','07-bamu-portfolio-admin-profile.png','08-bamu-portfolio-admin-skill-drag.png'], caption: 'Bamu Portfolio Home Page', github: 'https://github.com/a892842486/bamu-portfolio', demo: 'https://bamu-portfolio.onrender.com/', demoLabel: 'Bamu Portfolio'
  },
  {
    name: 'Amiibo Store（JD Store）', method: '自主手寫開發', methodKey: '手寫', methodClass: 'hand',
    summary: '以 Ruby on Rails 開發的電商網站，包含會員驗證、商品管理、購物車、結帳、訂單追蹤與後台。',
    skills: ['Ruby on Rails','JavaScript','Tailwind CSS','PostgreSQL','Devise','Active Storage','AWS S3'],
    images: ['01-amiibo-store-home.png','02-amiibo-store-product.png','03-amiibo-store-product-show.png','04-amiibo-store-cart.png','05-amiibo-store-checkout.png','06-amiibo-store-order-show.png','07-amiibo-store-order-email.png','08-amiibo-store-admin-products.png','09-amiibo-store-admin-orders.png','10-amiibo-store-admin-order-show.png','11-amiibo-store-i18n.png'], caption: 'Home Page', github: 'https://github.com/a892842486/amiibo-store', demo: 'https://jdstore20260510.onrender.com'
  },
];

const grid = document.querySelector('#project-grid');
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function renderProjects(filter = 'all') {
  const visible = projects.filter(project => filter === 'all' || project.methodKey === filter);
  grid.innerHTML = visible.map((project, index) => {
    const image = project.images[0];
    const visual = image
      ? `<img src="assets/images/${escapeHTML(image)}" alt="${escapeHTML(project.name)}：${escapeHTML(project.caption || '作品畫面')}" loading="lazy"><span class="image-count">${String(index + 1).padStart(2,'0')} / ${project.images.length || 1}</span>`
      : '<div class="missing-art">作品畫面待補充</div>';
    const tags = project.skills.length ? project.skills.map(skill => `<span>${escapeHTML(skill)}</span>`).join('') : '<span>技術資料待補充</span>';
    const tool = project.tool ? `<span>開發工具：${escapeHTML(project.tool)}</span>` : '';
    const links = [project.github && `<a href="${escapeHTML(project.github)}" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>`, project.demo && `<a href="${escapeHTML(project.demo)}" target="_blank" rel="noreferrer">${escapeHTML(project.demoLabel || 'Live Demo')} <span>↗</span></a>`, project.readingUrl && `<a href="${escapeHTML(project.readingUrl)}" target="_blank" rel="noreferrer">${escapeHTML(project.readingLabel || 'Reading Blog')} <span>↗</span></a>`].filter(Boolean).join('');
    const pending = project.pending ? '<span class="pending-copy">專案資料待補充</span>' : `<span class="image-caption">${escapeHTML(project.caption || '')}</span>`;
    const relation = project.extension ? '<span class="pending-copy">Bamu Portfolio 延伸功能，與主作品合計一項</span>' : '';
    return `<article class="project-card"><div class="project-visual">${visual}</div><div class="project-body"><div class="card-topline"><h3>${escapeHTML(project.name)}</h3><span class="method ${project.methodClass}">${escapeHTML(project.method)}</span></div><p class="project-summary">${escapeHTML(project.summary)}</p>${relation}<div class="project-tags">${tags}${tool}</div><div class="card-footer"><div class="card-links">${links || '<span class="pending-copy">連結待補充</span>'}</div>${pending}</div></div></article>`;
  }).join('');
  grid.querySelectorAll('.project-visual img').forEach(image => image.addEventListener('error', () => {
    const placeholder = document.createElement('div');
    placeholder.className = 'missing-art';
    placeholder.textContent = '作品截圖待補充';
    image.replaceWith(placeholder);
  }, { once: true }));
  document.querySelector('#project-count').textContent = `${visible.filter(project => !project.extension).length} 個作品`;
}
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active');
  button.classList.add('active');
  renderProjects(button.dataset.filter);
}));
renderProjects();

const themeToggle = document.querySelector('#theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === 'dark';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? '切換淺色模式' : '切換深色模式');
  themeToggle.title = isDark ? '切換淺色模式' : '切換深色模式';
  themeToggle.querySelector('.theme-icon').textContent = isDark ? '☼' : '◐';
  themeToggle.querySelector('.theme-label').textContent = isDark ? '淺色' : '深色';
  themeColor.setAttribute('content', isDark ? '#10151d' : '#f5f6f8');
}
applyTheme(document.documentElement.dataset.theme || 'light');
themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  try { localStorage.setItem('portfolio-theme', nextTheme); } catch (_) {}
});
