const grid = document.getElementById('grid');
const buttons = document.querySelectorAll('[data-cat]');

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function extractYouTubeId(input) {
  const raw = String(input || '').trim();
  if (!raw) return '';
  if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) return raw;
  const match = raw.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : raw;
}

function show(cat = 'Semua') {
  const posts = Array.isArray(window.RULL_POSTS) ? window.RULL_POSTS : [];
  const list = posts.filter((p) => cat === 'Semua' || p.category === cat);

  if (!list.length) {
    grid.innerHTML = '<p class="empty">Belum ada postingan di kategori ini.</p>';
    return;
  }

  grid.innerHTML = list.map((p) => {
    const title = escapeHtml(p.title || 'Postingan Rull Volta');
    const category = escapeHtml(p.category || 'Artikel');
    const description = escapeHtml(p.description || '');
    const date = escapeHtml(p.date || '');
    const coverText = escapeHtml(p.cover || 'RULL VOLTA');
    const url = escapeHtml(p.url || '#');
    const videoId = extractYouTubeId(p.video);

    const media = videoId
      ? `<div class="video-cover"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}" title="${title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`
      : `<div class="cover"><span>${coverText}</span></div>`;

    return `<article class="card">${media}<div class="body"><span class="tag">${category}</span><h3>${title}</h3><p>${description}</p><div class="foot"><span>${date}</span><a href="${url}" target="_blank" rel="noopener noreferrer">Buka ↗</a></div></div></article>`;
  }).join('');
}

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    buttons.forEach((x) => x.classList.remove('active'));
    btn.classList.add('active');
    show(btn.dataset.cat);
  });
});

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

show();
