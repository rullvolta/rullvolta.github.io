const grid=document.getElementById('grid');
const buttons=document.querySelectorAll('[data-cat]');
function show(cat='Semua'){
  const list=(window.RULL_POSTS||[]).filter(p=>cat==='Semua'||p.category===cat);
  grid.innerHTML=list.map(p=>{
    const media=p.video
      ? `<div class="video-cover"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(p.video)}" title="${p.title.replace(/&/g,'&amp;').replace(/"/g,'&quot;')}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`
      : `<div class="cover"><span>${p.cover||'RULL VOLTA'}</span></div>`;
    return `<article class="card">${media}<div class="body"><span class="tag">${p.category||'Artikel'}</span><h3>${p.title}</h3><p>${p.description||''}</p><div class="foot"><span>${p.date||''}</span><a href="${p.url||'#'}" target="_blank" rel="noopener">Buka ↗</a></div></div></article>`;
  }).join('')||'<p class="empty">Belum ada postingan di kategori ini.</p>';
}
buttons.forEach(b=>b.onclick=()=>{buttons.forEach(x=>x.classList.remove('active'));b.classList.add('active');show(b.dataset.cat)});
document.getElementById('year').textContent=new Date().getFullYear();
show();
