// Animasi penutup: pop up mini profil sosial, muncul satu per satu dari kiri ke kanan
(() => {
  const list = [
    ['GitHub', '@abeexe', 'Kode & repositori', 'https://github.com/abeexe', '#8b949e'],
    ['LinkedIn', 'Abimanyu Erwantama', 'Profil profesional', 'https://www.linkedin.com/in/abimanyu-erwantama-88191043a/', '#0a66c2'],
    ['Instagram', '@manyu.e', 'Keseharian', 'https://www.instagram.com/manyu.e/', '#d62976'],
    ['TikTok', '@mnyu.erw', 'Video pendek', 'https://www.tiktok.com/@mnyu.erw', '#25f4ee']
  ];
  const start = () => {
    const host = document.querySelector('footer') || document.getElementById('contact');
    if (!host) return;
    document.head.appendChild(document.createElement('style')).textContent = `
.soc{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;width:min(920px,92%);margin:24px auto;padding-bottom:max(70px,env(safe-area-inset-bottom))}
@media(max-width:700px){.soc{grid-template-columns:repeat(2,minmax(0,1fr))}}
.soc a{display:block;overflow:hidden;border-radius:14px;border:1px solid var(--border-strong);background:var(--bg-elevated);color:var(--text-primary);text-decoration:none;opacity:0;transform:translateY(30px) scale(.7)}
.soc.on a{opacity:1;transform:none;transition:opacity .25s,transform .4s cubic-bezier(.2,1.4,.4,1);transition-delay:calc(var(--i)*.35s)}
.soc a:hover{border-color:var(--c)}
.soc i{display:block;height:44px;background:var(--c)}
.soc b{display:grid;place-items:center;width:44px;height:44px;margin:-22px 0 0 12px;border-radius:50%;background:var(--bg);border:2px solid var(--c);font:700 18px var(--font-display)}
.soc span{display:block;padding:8px 12px 12px;font:500 12px/1.5 var(--font-sans);overflow-wrap:anywhere}
.soc strong{display:block;font:700 15px var(--font-display)}`;
    const box = document.createElement('div');
    box.className = 'soc';
    box.innerHTML = list.map(([name, user, note, url, color], i) =>
      `<a href="${url}" target="_blank" rel="noopener noreferrer" style="--i:${i};--c:${color}"><i></i><b>${name[0]}</b><span><strong>${name}</strong>${user}<br>${note} ↗</span></a>`).join('');
    host.after(box);
    new IntersectionObserver(([e], o) => {
      if (e.isIntersecting) { box.classList.add('on'); o.disconnect(); }
    }, { threshold: 0.3 }).observe(box);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
