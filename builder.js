(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Tombol lewati animasi: pilihan diingat selama tab terbuka
  let off = false;
  try { off = sessionStorage.getItem('noAnim') === '1'; } catch (e) {}
  const skipBtn = document.body.appendChild(document.createElement('button'));
  skipBtn.type = 'button';
  skipBtn.className = 'skip-anim';
  skipBtn.textContent = off ? 'Putar animasi' : 'Lewati animasi';
  skipBtn.onclick = (e) => {
    e.stopPropagation();
    try { sessionStorage.setItem('noAnim', off ? '0' : '1'); } catch (err) {}
    location.reload();
  };
  if (off) { document.getElementById('preloader')?.remove(); return; }
  window.PageBuilder = true; // script.js melewati animasi masuk bawaannya

  const ITEMS = '.hero__topbar,.hero__eyebrow,.line-wrap,.hero__role,.hero__headline,.hero__tagline,.hero__actions,.hero__socials,.hero__media,.hero__scroll,.section-header,.about__statement,.spec-item,.about__body > p,.tools-hint,.tool-group__header,.tool-card,.ai-card,.phone-stage,.reel .project-card:first-child,.reel-toc,.timeline-item,.contact__header,.contact__actions > *,.channel-card';
  const DUR = 1800; // semua bagian dalam satu layar selesai pada saat yang sama
  const rand = (a, b) => a + Math.random() * (b - a);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms * 0.55));
  const div = (cls, text = '') => { const n = document.createElement('div'); n.className = cls; n.textContent = text; return n; };
  const at = (x, y) => `translate(${x}px,${y}px)`;
  const layer = document.body.appendChild(div('bld-layer'));
  layer.setAttribute('aria-hidden', 'true');
  setInterval(() => { layer.style.height = `${document.body.scrollHeight}px`; }, 350);
  const sy = (host) => (host === layer ? scrollY : 0);
  const fly = (node, frames, opt, host = layer) => {
    host.appendChild(node);
    node.animate(frames, { fill: 'both', ...opt }).onfinish = () => node.remove();
  };
  const cursor = () => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 14 19');
    s.setAttribute('class', 'bld-cur');
    s.innerHTML = '<path d="M1 1V16L4.8 12.5L7.5 18L10.3 16.7L7.6 11.4H13Z"/>';
    return s;
  };
  const badge = (x, top, text, delay = 0, y = top + scrollY) => fly(div('bld-key', text), [
    { transform: at(x, y + 8), opacity: 0 },
    { transform: at(x, y), opacity: 1, offset: 0.2 },
    { transform: at(x, y + 4), opacity: 1, offset: 0.35 },
    { transform: at(x, y), opacity: 1, offset: 0.78 },
    { transform: at(x, y - 12), opacity: 0 }
  ], { duration: 320, delay, easing: 'cubic-bezier(.22,1,.36,1)' });

  // Kursor putih "mengeblok": menyeret kotak seleksi dari pojok ke pojok
  const select = (b, host = layer, ms = 340, solo = true) => {
    if (b.width < 18 || b.height < 18) return;
    const box = div('bld-sel');
    box.dataset.size = `${Math.round(b.width)} × ${Math.round(b.height)}`;
    Object.assign(box.style, { left: `${b.left}px`, top: `${b.top + sy(host)}px` });
    fly(box, [
      { width: '0px', height: '0px', opacity: 1 },
      { width: `${b.width}px`, height: `${b.height}px`, opacity: 1, offset: 0.56 },
      { width: `${b.width}px`, height: `${b.height}px`, opacity: 1, offset: 0.84 },
      { width: `${b.width}px`, height: `${b.height}px`, opacity: 0 }
    ], { duration: ms / 0.9, easing: 'cubic-bezier(.22,1,.36,1)' }, host);
    if (solo) fly(cursor(), [
      { transform: at(b.left, b.top + sy(host)), opacity: 1 },
      { transform: at(b.right, b.bottom + sy(host)), opacity: 1, offset: 0.56 },
      { transform: at(b.right, b.bottom + sy(host)) + ' scale(.78)', opacity: 1, offset: 0.74 },
      { transform: at(b.right + 24, b.bottom + 24 + sy(host)), opacity: 0 }
    ], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' }, host);
  };

  // Kotak mini blok untuk penempatan satu per satu pada foto/elemen
  const live = new Set(); // bagian yang sedang dibangun
  const spots = [];       // titik kursor aktif, supaya tidak bertabrakan
  const MAX = innerWidth < 700 ? 30 : 80;
  const SIDES = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [1, -1], [-1, 1]];
  let turn = 0;

  const botNode = (label) => {
    const n = div('bld-bot');
    n.innerHTML = '<svg class="bld-cur" viewBox="0 0 14 19"><path d="M1 1V16L4.8 12.5L7.5 18L10.3 16.7L7.6 11.4H13Z"/></svg>';
    n.append(div('bld-tag', label));
    n.style.opacity = '1';
    return n;
  };
  // Satu kursor: datang dari luar, bekerja mengikuti path(p), lalu menghilang
  const worker = (label, path, [sx, sy]) => {
    const [x, y] = path(1);
    if (spots.length >= MAX || spots.some((s) => Math.abs(s[0] - x) < 14 && Math.abs(s[1] - y) < 14)) return null;
    const spot = [x, y], n = layer.appendChild(botNode(label)), top = scrollY;
    spots.push(spot);
    const fx = x + sx * 260, fy = y + sy * 180;
    return (p) => {
      const [px, py] = path(p), k = Math.pow(1 - Math.min(1, p / 0.28), 3);
      n.style.transform = at(px + (fx - px) * k, py + (fy - py) * k + top);
      if (p >= 1) {
        spots.splice(spots.indexOf(spot), 1);
        n.animate([{ opacity: 1 }, { opacity: 0, translate: `${sx * 60}px ${sy * 45}px` }], { duration: 260, fill: 'forwards' }).onfinish = () => n.remove();
      }
    };
  };

  // Pecah teks jadi huruf untuk efek mengetik; dikembalikan setelah selesai
  const split = (el) => {
    const nodes = [], chars = [], wraps = [];
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const t = walk.currentNode;
      if (t.textContent.trim() && !t.parentElement.closest('svg,canvas,.tool-tooltip,.hero__photo-fallback')) nodes.push(t);
    }
    nodes.forEach((t) => {
      const wrap = document.createElement('span');
      t.textContent.split(/(\s+)/).forEach((part) => {
        if (!part.trim()) return wrap.append(part);
        const word = document.createElement('span');
        word.className = 'bld-word';
        [...part].forEach((ch) => {
          const c = document.createElement('span');
          c.className = 'bld-c';
          c.textContent = ch;
          chars.push(c);
          word.append(c);
        });
        wrap.append(word);
      });
      t.replaceWith(wrap);
      wraps.push([wrap, t]);
    });
    return { chars, restore: () => wraps.forEach(([w, t]) => w.isConnected && w.replaceWith(t)) };
  };

  const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(2 - 2 * p, 2) / 2);
  const seg = (p, a, b) => ease(Math.max(0, Math.min(1, (p - a) / (b - a))));
  const IBEAM = '<svg class="bld-cur" viewBox="0 0 14 19"><path d="M3 1h3l1 1 1-1h3v2H8v13h3v2H8l-1-1-1 1H3v-2h3V3H3Z"/></svg>';
  const bot = (label) => {
    const n = botNode(label);
    if (label === 'mengetik') n.firstChild.outerHTML = IBEAM;
    const crowded = layer.querySelectorAll('.bld-bot').length >= (innerWidth < 700 ? 8 : 18);
    n.style.transition = 'transform .12s linear';
    if (!crowded) layer.appendChild(n);
    return {
      to: (x, y) => { n.goal = [x, y]; },
      say: (t) => { const tag = n.lastChild; if (tag.textContent !== t) tag.textContent = t; },
      off: () => n.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' }).onfinish = () => n.remove()
    };
  };
  const frameBox = (x, y) => {
    const f = layer.appendChild(div('bld-sel'));
    f.style.left = `${x}px`; f.style.top = `${y}px`;
    return f;
  };

  // Ketik: tiap potongan teks punya kursor sendiri; angka dihitung naik
  const typing = (el, steps, ends) => {
    const { chars, restore } = split(el);
    if (!chars.length) return;
    const groups = [];
    chars.forEach((ch) => {
      const owner = ch.parentElement.parentElement, g = groups[groups.length - 1];
      if (g) g.list.push(ch);
      else groups.push({ owner, list: [ch] });
    });
    groups.forEach(({ list }) => {
      const xy = list.map((ch) => { const b = ch.getBoundingClientRect(); return [b.right, b.top + scrollY + b.height * 0.5]; });
      const c = bot('mengetik');
      // Angka: kelompokkan digit yang bersebelahan, lalu hitung dari nol
      const nums = [];
      list.forEach((ch, i) => {
        if (!/\d/.test(ch.textContent)) return;
        const n = nums[nums.length - 1];
        if (n && n.spans[n.spans.length - 1] === list[i - 1]) n.spans.push(ch);
        else nums.push({ spans: [ch] });
      });
      nums.forEach((n) => n.spans.forEach((s) => { s.classList.add('bld-num'); s.dataset.d = '0'; }));
      let total = 0;
      const when = list.map((ch, i) => (total += 0.5 + Math.random() + (i && ch.parentElement !== list[i - 1].parentElement ? 1.4 : 0)));
      let shown = 0;
      steps.push((p) => {
        const now = Math.max(0, Math.min(1, (p - 0.06) / 0.86)) * total;
        let count = shown;
        while (count < list.length && when[count] <= now) count++;
        if (count > shown) {
          list[shown - 1]?.classList.remove('bld-caret');
          while (shown < count) list[shown++].classList.add('bld-on');
          list[shown - 1].classList.add('bld-caret');
        }
        nums.forEach((n) => {
          const target = Number(n.spans.map((s) => s.textContent).join(''));
          const v = String(Math.round(target * seg(p, 0.1, 0.97))).padStart(n.spans.length, '0');
          n.spans.forEach((s, i) => { s.dataset.d = v[i]; });
        });
        const [x, y] = xy[Math.max(0, shown - 1)];
        c.to(x + 4, y + 4);
      });
      ends.push(() => c.off());
    });
    ends.push(restore);
  };

  // Foto, ID card, ikon, gambar: diblok dulu, lalu disusun balok demi balok secara acak
  const blocks = (target, name, steps, ends) => {
    const src = target.querySelector('canvas, img');
    const ready = src && (src.tagName === 'CANVAS' || (src.complete && src.naturalWidth > 0)) && src.getBoundingClientRect().width > 0;
    const host = ready ? src : target;
    const r = host.getBoundingClientRect(), x = r.left, y = r.top + scrollY, w = r.width, h = r.height;
    if (!w || !h) return;
    const cols = w < 120 ? 4 : 8, rows = w < 120 ? 4 : Math.max(4, Math.round(8 * h / w));
    const tw = w / cols, th = h / rows, dpr = Math.min(devicePixelRatio, 2);
    let pic = null;
    if (ready) {
      pic = document.createElement('canvas');
      pic.width = w * dpr; pic.height = h * dpr;
      const g = pic.getContext('2d'), sw = src.naturalWidth || src.width, sh = src.naturalHeight || src.height;
      const fit = getComputedStyle(src).objectFit;
      const k = fit === 'cover' ? Math.max(w / sw, h / sh) : Math.min(w / sw, h / sh);
      const dw = fit === 'fill' ? w : sw * k, dh = fit === 'fill' ? h : sh * k;
      g.drawImage(src, (w - dw) / 2 * dpr, (h - dh) / 2 * dpr, dw * dpr, dh * dpr);
    }
    const order = [...Array(cols * rows).keys()].sort((a, b) => (a % cols + Math.floor(a / cols)) - (b % cols + Math.floor(b / cols)));
    const tiles = order.map((i) => {
      const col = i % cols, row = Math.floor(i / cols), t = document.createElement('canvas');
      t.width = Math.ceil(tw * dpr); t.height = Math.ceil(th * dpr);
      t.style.cssText = `position:absolute;left:${x + col * tw}px;top:${y + row * th}px;width:${tw + 0.5}px;height:${th + 0.5}px;opacity:0;border-radius:2px`;
      const g = t.getContext('2d');
      if (pic) g.drawImage(pic, col * tw * dpr, row * th * dpr, tw * dpr, th * dpr, 0, 0, t.width, t.height);
      else { g.fillStyle = 'rgba(255,212,71,.35)'; g.fillRect(1, 1, t.width - 2, t.height - 2); }
      return layer.appendChild(t);
    });
    const c = bot(name), f = frameBox(x, y);
    host.style.visibility = 'hidden';
    steps.push((p) => {
      const sel = seg(p, 0.04, 0.3);
      f.style.width = `${w * sel}px`; f.style.height = `${h * sel}px`;
      f.style.opacity = p < 0.9 ? '1' : '0';
      f.dataset.size = `${Math.round(w * sel)} × ${Math.round(h * sel)}`;
      let last = null;
      tiles.forEach((t, i) => {
        const q = seg(p, 0.3 + (i / tiles.length) * 0.56, 0.4 + (i / tiles.length) * 0.56);
        t.style.opacity = q;
        t.style.transform = `translateY(${(1 - q) * 8}px)`;
        if (q > 0) last = t;
      });
      if (p < 0.3 || !last) c.to(x + w * sel, y + h * sel);
      else c.to(parseFloat(last.style.left) + tw / 2, parseFloat(last.style.top) + th / 2);
    });
    ends.push(() => { host.style.visibility = ''; tiles.forEach((t) => t.remove()); f.remove(); c.off(); });
  };

  // Salin & taruh: blok yang sama diseret dari blok pertama ke tempatnya
  const copyDrop = (el, source, steps, ends) => {
    const a = source.getBoundingClientRect(), r = el.getBoundingClientRect();
    const x = r.left, y = r.top + scrollY, ox = a.left - r.left, oy = a.top - r.top;
    const c = bot('salin'), f = frameBox(x, y), img = el.querySelector('img');
    f.style.width = `${r.width}px`; f.style.height = `${r.height}px`;
    if (img && img.naturalWidth) {
      const copy = img.cloneNode();
      copy.removeAttribute('class');
      copy.style.cssText = 'position:absolute;inset:20%;width:60%;height:60%;object-fit:contain';
      f.append(copy);
    }
    el.style.opacity = '0';
    steps.push((p) => {
      const m = seg(p, 0.28, 0.76), dx = ox * (1 - m), dy = oy * (1 - m) - Math.sin(m * Math.PI) * 24;
      f.style.translate = `${dx}px ${dy}px`;
      f.style.opacity = p < 0.14 || p > 0.9 ? '0' : '1';
      f.dataset.size = p < 0.28 ? 'disalin' : 'ditaruh';
      c.say(p < 0.28 ? 'Ctrl + C' : p < 0.76 ? 'seret' : 'taruh');
      c.to(x + r.width * 0.62 + dx, y + r.height * 0.6 + dy);
      el.style.opacity = String(seg(p, 0.76, 0.92));
    });
    ends.push(() => { el.style.opacity = ''; f.remove(); c.off(); });
  };

  const prepare = (el, source) => {
    el.classList.add('bld-done');
    const steps = [], ends = [];
    if (source) copyDrop(el, source, steps, ends);
    else if (el.matches('.hero__media')) blocks(el, 'gambar', steps, ends);
    else if (el.matches('.tool-card,.ai-card')) {
      const r = el.getBoundingClientRect(), x = r.left, y = r.top + scrollY;
      const c = bot('ikon'), f = frameBox(x, y);
      el.style.opacity = '0';
      steps.push((p) => {
        const g = seg(p, 0.05, 0.55);
        f.style.width = `${r.width * g}px`; f.style.height = `${r.height * g}px`;
        f.style.opacity = p < 0.85 ? '1' : '0';
        el.style.opacity = String(seg(p, 0.5, 0.9));
        c.to(x + r.width * g, y + r.height * g);
      });
      ends.push(() => { el.style.opacity = ''; f.remove(); c.off(); });
    }
    else {
      if (el.matches('.project-card,.phone-stage,.reel-toc,.timeline-item,.spec-item,.channel-card,.hero__actions,.hero__socials,.contact__actions > *,.about__statement')) {
        // Kartu: diblok dulu, isinya lalu diketik
        const r = el.getBoundingClientRect(), x = r.left, y = r.top + scrollY;
        const c = bot(el.matches('.project-card,.phone-stage') ? 'diagram' : 'blok'), f = frameBox(x, y);
        el.style.clipPath = 'inset(0 100% 100% 0)';
        steps.push((p) => {
          const g = seg(p, 0.04, 0.4);
          f.style.width = `${r.width * g}px`; f.style.height = `${r.height * g}px`;
          f.style.opacity = p < 0.5 ? '1' : '0';
          f.dataset.size = `${Math.round(r.width * g)} × ${Math.round(r.height * g)}`;
          el.style.clipPath = g < 1 ? `inset(0 ${(1 - g) * 100}% ${(1 - g) * 100}% 0)` : '';
          c.to(x + r.width * g, y + r.height * g);
        });
        ends.push(() => { el.style.clipPath = ''; f.remove(); c.off(); });
        const pic = el.querySelector('.project-card__media:not(.has-fallback)');
        if (pic) blocks(pic, 'gambar', steps, ends);
      }
      if (!el.matches('.phone-stage')) typing(el, steps, ends);
    }
    return { steps, end: () => ends.forEach((f) => f()) };
  };

  // Kursor tidak bertabrakan: ujungnya diberi jarak, label yang menimpa disembunyikan
  const settle = () => {
    const placed = [];
    layer.querySelectorAll('.bld-bot').forEach((n) => {
      let [x, y] = n.goal || [0, 0];
      placed.forEach(([px, py]) => { if (Math.abs(px - x) < 26 && Math.abs(py - y) < 30) y = py + 30; });
      const near = placed.some(([px, py]) => Math.abs(px - x) < 84 && Math.abs(py - y) < 26);
      placed.push([x, y]);
      n.lastChild.style.opacity = near ? '0' : '1';
      n.style.transform = at(x - 2, y - 2);
    });
  };

  // Semua elemen dalam satu kelompok memakai satu jam yang sama
  const run = (els) => {
    const sorted = [...els].sort((a, b) => { const x = a.getBoundingClientRect(), y = b.getBoundingClientRect(); return (x.top - y.top) || (x.left - y.left); });
    const first = new Map();
    const jobs = sorted.map((el) => {
      if (!el.matches('.tool-card,.ai-card,.spec-item,.channel-card,.timeline-item')) return prepare(el);
      const source = first.get(el.parentElement);
      if (!source) first.set(el.parentElement, el);
      return prepare(el, source);
    });
    const job = { els, done: false };
    live.add(job);
    const t0 = performance.now();
    job.finish = () => {
      if (job.done) return;
      job.done = true;
      jobs.forEach((j) => { j.steps.forEach((s) => s(1)); j.end(); });
      live.delete(job);
      setTimeout(() => { if (!live.size) { layer.replaceChildren(); spots.length = 0; } }, 320);
    };
    const tick = (now) => {
      if (job.done) return;
      const p = Math.min(1, (now - t0) / DUR);
      if (p >= 1) return job.finish();
      jobs.forEach((j) => j.steps.forEach((s) => s(p)));
      settle();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // Scroll halus otomatis: berhenti saat ada yang dibangun atau saat disentuh
  const autoScroll = () => {
    let auto = true, pos = scrollY, speed = 0, last = performance.now();
    const deadline = last + 57000; // total ±1 menit termasuk booting (ubah angka ini untuk mengatur durasi)
    const stop = () => { auto = false; window.autoStopped = true; };
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((t) => addEventListener(t, stop, { passive: true }));
    const step = (now) => {
      if (!auto) return;
      const dt = Math.min(34, now - last) / 1000;
      last = now;
      // Kecepatan menyesuaikan sisa jarak, supaya sampai bawah tepat pada waktunya
      const left = document.documentElement.scrollHeight - innerHeight - pos;
      const target = left / Math.max(1, (deadline - now) / 1000);
      speed += ((window.idCardHold ? 0 : target) - speed) * 0.03;
      pos = Math.min(document.documentElement.scrollHeight - innerHeight, pos + speed * dt);
      if (window.lenis) window.lenis.scrollTo(pos, { immediate: true });
      else scrollTo(0, pos);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const boot = async () => {
    document.getElementById('preloader')?.remove();
    const screen = div('boot');
    screen.setAttribute('aria-hidden', 'true');
    screen.innerHTML = '<div class="boot__box"><pre class="boot__log"></pre><div class="boot__logo">AE<span>.</span></div><div class="boot__num">000</div><div class="boot__bar"><i></i></div><p>Ketuk untuk layar penuh</p></div>';
    document.body.append(screen);
    let skip = false;
    screen.onclick = () => {
      skip = true;
      const root = document.documentElement;
      (root.requestFullscreen || root.webkitRequestFullscreen)?.call(root)?.catch?.(() => {});
    };
    const log = screen.querySelector('.boot__log'), num = screen.querySelector('.boot__num'), bar = screen.querySelector('.boot__bar i');

    const t0 = performance.now(), total = 1100;
    const tick = () => {
      const p = skip ? 1 : Math.min(1, (performance.now() - t0) / total);
      const v = Math.round(100 * (1 - (1 - p) ** 2));
      num.textContent = String(v).padStart(3, '0');
      bar.style.transform = `scaleX(${v / 100})`;
      if (p < 1 && screen.isConnected) requestAnimationFrame(tick);
    };
    tick();

    setTimeout(() => {
      const logo = screen.querySelector('.boot__logo');
      if (logo && screen.isConnected) select(logo.getBoundingClientRect(), screen);
    }, 600);
    setTimeout(() => {
      const logo = screen.querySelector('.boot__logo');
      if (logo && screen.isConnected) {
        const b = logo.getBoundingClientRect();
        badge(b.right + 12, b.top, 'Ctrl+C', 0, b.top);
      }
    }, 1050);

    for (const line of ['> init abeexe.portfolio', '> load plc_modules ... OK', '> mount photos ...... OK', '> run build.sh']) {
      for (const ch of line) {
        if (skip) break;
        log.textContent += ch;
        await sleep(rand(3, 8));
      }
      log.textContent += '\n';
      if (!skip) await sleep(30);
    }
    while (!skip && performance.now() - t0 < total + 100) await sleep(40);
    screen.classList.add('boot--out');
    await sleep(300);
    screen.remove();
  };

  const start = async () => {
    const sections = [...document.querySelectorAll('main > section')];
    sections.forEach((s) => s.classList.add('bld-pending'));
    await boot();
    if (window.lenis) Object.assign(window.lenis.options, { duration: undefined, lerp: 0.085 });

    // Elemen yang masuk layar bersamaan memakai jam yang sama
    const seen = new IntersectionObserver((entries) => {
      const els = entries.filter((e) => e.isIntersecting).map((e) => e.target);
      els.forEach((el) => seen.unobserve(el));
      const fresh = els.filter((el) => !el.classList.contains('bld-done'));
      if (fresh.length) run(fresh);
    }, { rootMargin: '0px 0px -10% 0px' });
    const watch = (root) => root.querySelectorAll(ITEMS).forEach((el) => seen.observe(el));
    sections.forEach(watch);

    document.getElementById('langToggle')?.addEventListener('click', () => {
      live.forEach((j) => j.finish());
      requestAnimationFrame(() => document.querySelectorAll(ITEMS).forEach((el) => el.classList.add('bld-done')));
    }, true);
    // Klik menu: bagian tujuan dibangun ulang
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      const target = link && link.hash.length > 1 && document.querySelector(`main > section${link.hash}`);
      if (!target) return;
      live.forEach((j) => j.finish());
      target.querySelectorAll(ITEMS).forEach((el) => { el.classList.remove('bld-done'); seen.unobserve(el); });
      setTimeout(() => watch(target), 650);
    });
    autoScroll();
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
