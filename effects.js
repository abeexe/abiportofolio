(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || sessionStorage.getItem('noAnim') === '1';
  const frame = document.getElementById('heroPhotoFrame');
  if (!frame) return;

  const NAME = 'ABIMANYU ERWANTAMA';
  // Pita kain: motif navy, hitam, cream digambar sekali lalu dibengkokkan mengikuti tali
  const tex = document.createElement('canvas');
  tex.width = 1280; tex.height = 64;
  const weave = () => {
    const g = tex.getContext('2d');
    const rect = (c, y, h) => { g.fillStyle = c; g.fillRect(0, y, 1280, h); };
    rect('#14264d', 0, 64);
    for (let y = 0; y < 64; y += 4) for (let x = (y % 8) / 2; x < 1280; x += 4) {
      g.fillStyle = 'rgba(255,255,255,.11)'; g.fillRect(x, y, 2, 2);
      g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x + 2, y + 2, 2, 2);
    }
    rect('#0a1430', 0, 5); rect('#0a1430', 59, 5);
    g.fillStyle = 'rgba(225,230,240,.7)';
    for (let x = 0; x < 1280; x += 16) { g.fillRect(x, 9, 10, 3); g.fillRect(x, 52, 10, 3); }
    g.fillStyle = '#f4f1e8'; g.font = '700 25px Arial, sans-serif'; g.textBaseline = 'middle';
    for (let x = 0; x < 1280; x += 320) g.fillText('ABIMANYU ERWANTAMA', x + 16, 33, 288);
    const shade = g.createLinearGradient(0, 0, 0, 64);
    [[0, 'rgba(0,0,0,.5)'], [0.18, 'rgba(255,255,255,.16)'], [0.4, 'rgba(255,255,255,0)'], [0.75, 'rgba(0,0,0,.08)'], [1, 'rgba(0,0,0,.55)']].forEach(([p, c]) => shade.addColorStop(p, c));
    g.fillStyle = shade; g.fillRect(0, 0, 1280, 64);
  };
  weave();
  const ribbon = (g, pts, w) => {
    const line = [pts[0]];
    let from = pts[0];
    for (let i = 1; i < pts.length - 1; i++) {
      const c = pts[i], to = { x: (c.x + pts[i + 1].x) / 2, y: (c.y + pts[i + 1].y) / 2 };
      for (let t = 0.2; t <= 1; t += 0.2) line.push({ x: (1 - t) ** 2 * from.x + 2 * (1 - t) * t * c.x + t * t * to.x, y: (1 - t) ** 2 * from.y + 2 * (1 - t) * t * c.y + t * t * to.y });
      from = to;
    }
    line.push(pts[pts.length - 1]);
    g.save();
    g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 8; g.shadowOffsetX = 4; g.shadowOffsetY = 6;
    g.strokeStyle = '#090a0f'; g.lineWidth = w - 3; g.lineJoin = 'round';
    g.beginPath(); line.forEach((p) => g.lineTo(p.x, p.y)); g.stroke();
    g.restore();
    let u = 0;
    for (let i = 1; i < line.length; i++) {
      const p = line[i - 1], q = line[i], len = Math.hypot(q.x - p.x, q.y - p.y);
      if (!len) continue;
      g.save(); g.translate(p.x, p.y); g.rotate(Math.atan2(q.y - p.y, q.x - p.x));
      g.drawImage(tex, u % 640, 0, len * 64 / w, 64, -0.5, -w / 2, len + 1, w);
      g.restore();
      u += len * 64 / w;
    }
  };

  // Suara dibuat langsung (tanpa file), mengikuti tombol SND
  const toggle = document.getElementById('soundToggle');
  const soundOn = () => toggle?.getAttribute('aria-pressed') === 'true';
  let ac, noise;
  const audio = () => {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  };
  // hiss: desir (kain, kertas, angin); beep: nada (klik, logam)
  const sfx = (kind, freq, dur, vol = 0.1, to = freq) => {
    if (!soundOn() || document.hidden) return;
    const c = audio(), now = c.currentTime, g = c.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    g.connect(c.destination);
    const src = kind === 'hiss' ? c.createBufferSource() : c.createOscillator();
    let out = src, hz;
    if (kind === 'hiss') { src.buffer = noise; out = c.createBiquadFilter(); out.type = 'bandpass'; hz = out.frequency; src.connect(out); }
    else { src.type = 'triangle'; hz = src.frequency; }
    hz.setValueAtTime(freq, now);
    hz.exponentialRampToValueAtTime(to, now + dur);
    out.connect(g); src.start(now); src.stop(now + dur);
  };
  // Nyalakan suara pada klik pertama (browser melarang suara sebelum ada klik)
  const first = (e) => {
    removeEventListener('click', first, true);
    if (toggle && !soundOn() && !e.target.closest('#soundToggle')) toggle.click();
  };
  addEventListener('click', first, true);
  document.addEventListener('click', (e) => {
    if (e.target.closest('.env__btn,.env__close')) { sfx('hiss', 3500, 0.45, 0.25, 700); sfx('beep', 520, 0.3, 0.06, 1040); }
    else if (e.target.closest('a,button')) sfx('beep', 700, 0.08, 0.08, 420);
  });
  let over, typed = 0;
  document.addEventListener('pointerover', (e) => {
    const el = e.target.closest('a,button,.tool-card,.ai-card,.project-card,.expertise-card');
    if (el && el !== over) sfx('beep', 1300, 0.04, 0.03);
    over = el;
  });
  // Bunyi ketikan saat halaman dirakit
  new MutationObserver(() => {
    if (performance.now() - typed < 70) return;
    typed = performance.now();
    sfx('hiss', 2200 + Math.random() * 1500, 0.035, 0.12);
  }).observe(document.querySelector('.bld-layer') || document.createElement('div'), { childList: true });

  /* Orang memakai lanyard dan ID card. Sisi belakang kartu polos */
  const cv = document.createElement('canvas');
  cv.className = 'profil2'; cv.width = 709; cv.height = 831;
  cv.setAttribute('role', 'img');
  cv.setAttribute('aria-label', 'Abimanyu memakai kartu identitas. Sentuh kartu untuk melihatnya, geser untuk memutar, atau seret ke saku.');
  frame.before(cv);
  frame.hidden = true;
  const g = cv.getContext('2d');
  const load = (src) => Object.assign(new Image(), { src });
  const man = load('person.webp'), photo = load('profile.webp'), dream = load('dream.jpg');
  const N = 14, CLIP = { x: 320, y: 468 }, POCKET = { x: 378, y: 396 };
  const straps = [{ x: 248, y: 292 }, { x: 368, y: 300 }].map((a) => ({
    a, seg: Math.hypot(CLIP.x - a.x, CLIP.y - a.y) / N * 1.02,
    pts: Array.from({ length: N + 1 }, (_, i) => {
      const x = a.x + (CLIP.x - a.x) * i / N, y = a.y + (CLIP.y - a.y) * i / N;
      return { x, y, ox: x, oy: y };
    })
  }));
  const c = { x: CLIP.x, y: CLIP.y, vx: 0, vy: 0, turn: 0, spin: 0, goal: 0, s: 0.24 };
  let grab = null, pocket = false, on = false, loop = 0;
  let slide = 0, gust = 0; // waktu mulai keluar saku dan tiupan angin

  // Dua sisi kartu digambar sekali per sisi di kanvas terpisah
  const sides = [0, 1].map(() => Object.assign(document.createElement('canvas'), { width: 680, height: 1040 }));
  const face = (back) => {
    const k = sides[back].getContext('2d');
    k.setTransform(2, 0, 0, 2, 0, 0);
    k.save(); k.beginPath(); k.roundRect(0, 0, 340, 520, 22); k.clip();
    const bg = k.createLinearGradient(0, 0, 340, 408);
    bg.addColorStop(0, '#242246'); bg.addColorStop(1, '#08090f');
    k.fillStyle = bg; k.fillRect(0, 0, 340, 520);
    if (!back && photo.naturalWidth) {
      const w = 270, h = 337, sc = Math.max(w / photo.naturalWidth, h / photo.naturalHeight);
      k.save(); k.beginPath(); k.roundRect(35, 45, w, h, 12); k.clip();
      k.drawImage(photo, 35 + (w - photo.naturalWidth * sc) / 2, 45, photo.naturalWidth * sc, photo.naturalHeight * sc);
      k.restore();
    }
    if (!back) {
      k.fillStyle = '#f5f3ec'; k.fillRect(0, 408, 340, 112);
      k.fillStyle = '#FFD447'; k.fillRect(0, 408, 340, 5);
      k.fillStyle = '#16171a'; k.font = '700 26px sans-serif';
      k.fillText('Abimanyu Erwantama', 18, 450, 304);
      k.font = '18px sans-serif';
      k.fillText('Automation Engineering', 18, 479);
      k.fillText('PNM Madiun', 18, 503);
    }
    if (back) {
      k.fillStyle = '#fff'; k.fillRect(0, 0, 340, 520);
      k.fillStyle = '#16171a'; k.font = '800 30px sans-serif'; k.textAlign = 'center';
      k.fillText('MY DREAM', 170, 62);
      k.fillStyle = '#FFD447'; k.fillRect(120, 72, 100, 5);
      if (dream.naturalWidth) {
        const sc = Math.min(316 / dream.naturalWidth, 420 / dream.naturalHeight), w = dream.naturalWidth * sc, h = dream.naturalHeight * sc;
        k.drawImage(dream, 170 - w / 2, 88 + (420 - h) / 2, w, h);
      }
    }
    k.restore();
  };

  // Kartu 3D: diiris tegak lalu diberi perspektif, tebal, dan kilau
  const card = (t) => {
    const cos = Math.cos(c.turn), sin = Math.sin(c.turn), back = cos < 0 ? 1 : 0;
    const w = 340 * c.s, h = 520 * c.s;
    const at = (u) => { const p = 600 / (600 + (u - 0.5) * w * sin); return [(u - 0.5) * w * cos * p, p]; };
    g.save();
    g.translate(c.x, c.y);
    g.rotate(pocket && !grab ? 0.05 : Math.max(-0.5, Math.min(0.5, -c.vx * 0.04 - (c.x - CLIP.x) * 0.001)));
    const metal = g.createLinearGradient(-10, 0, 10, 0);
    [[0, '#5d636b'], [0.35, '#f4f6f8'], [0.6, '#9aa1a9'], [1, '#4b5056']].forEach(([p, col]) => metal.addColorStop(p, col));
    g.fillStyle = metal; g.strokeStyle = metal;
    g.beginPath(); g.roundRect(-10, -6, 20, 11, 2); g.fill();
    g.lineWidth = 2.6; g.beginPath(); g.arc(0, 10, 6, 0, 6.29); g.stroke();
    g.beginPath(); g.roundRect(-4, 15, 8, 7, 2); g.fill();
    g.beginPath(); g.moveTo(0, 22); g.bezierCurveTo(9, 25, 8, 40, 0, 40); g.bezierCurveTo(-6, 40, -6, 34, -3, 33); g.stroke();
    g.lineWidth = 1.2; g.beginPath(); g.moveTo(-1, 23); g.lineTo(-5, 33); g.stroke();
    g.translate(0, 46);
    const quad = (dx, color) => {
      const [x0, p0] = at(0), [x1, p1] = at(1);
      g.fillStyle = color; g.beginPath();
      g.moveTo(x0 + dx, h / 2 * (1 - p0)); g.lineTo(x1 + dx, h / 2 * (1 - p1));
      g.lineTo(x1 + dx, h / 2 * (1 + p1)); g.lineTo(x0 + dx, h / 2 * (1 + p0)); g.fill();
    };
    const pt = (dx, dy) => {
      const [x, p] = at(dx < 0 ? dx / w : 1 + (dx - 6) / w);
      return [x, h / 2 + (dy < 0 ? dy - h / 2 : h / 2 + dy - 7) * p];
    };
    const pouch = (l, top, r, bottom, rad) => {
      const q = [pt(l, top), pt(r, top), pt(r, bottom), pt(l, bottom)];
      g.beginPath(); g.moveTo((q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2);
      for (let i = 1; i <= 4; i++) g.arcTo(...q[i % 4], ...q[(i + 1) % 4], Math.min(rad, Math.abs(q[1][0] - q[0][0]) / 3));
      g.closePath();
    };
    g.save();
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 12; g.shadowOffsetX = 3; g.shadowOffsetY = 7;
    pouch(-6, -19, 12, 14, 7); g.fillStyle = 'rgba(175,190,212,.42)'; g.fill();
    g.restore();
    for (let i = 0; i < 68; i++) {
      const [a, p] = at((back ? 67 - i : i) / 68), [b] = at((back ? 68 - i : i + 1) / 68);
      g.drawImage(sides[back], i * 10, 0, 10, 1040, Math.min(a, b), h / 2 * (1 - p), Math.abs(b - a) + 0.7, h * p);
    }
    quad(0, `rgba(0,0,0,${Math.abs(sin) * 0.45})`);
    const shine = g.createLinearGradient(-w, 0, w, h);
    const m = 0.5 + sin * 0.35;
    shine.addColorStop(m - 0.1, 'rgba(255,255,255,0)'); shine.addColorStop(m, 'rgba(255,255,255,.22)'); shine.addColorStop(m + 0.1, 'rgba(255,255,255,0)');
    quad(0, shine);
    // Lapisan depan cover
    g.lineJoin = 'round';
    g.save();
    pouch(-6, -19, 12, 14, 7); g.clip();
    g.fillStyle = 'rgba(215,232,250,.09)'; g.fillRect(-w, -30, w * 2, h + 60);
    g.fillStyle = 'rgba(225,238,252,.16)'; g.fillRect(-w, -30, w * 2, 30); // lidah atas lebih tebal
    const gloss = g.createLinearGradient(-w * 0.6, 0, w * 0.6, h);
    [[0, 0], [0.3, 0], [0.37, 0.22], [0.43, 0.02], [0.49, 0.1], [0.53, 0], [1, 0]].forEach(([p, a]) => gloss.addColorStop(p, `rgba(255,255,255,${a})`));
    g.fillStyle = gloss; g.fillRect(-w, -30, w * 2, h + 60);
    g.restore();
    pouch(-6, -19, 12, 14, 7);
    g.strokeStyle = 'rgba(30,36,48,.45)'; g.lineWidth = 2; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 0.9; g.stroke();
    pouch(-1.5, -2, 7.5, 8.5, 5); // garis pres di sekeliling kartu
    g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 0.8; g.stroke();
    // Lubang tembus pada lidah cover
    const slot = Math.max(3, 9 * Math.abs(cos));
    g.beginPath(); g.roundRect(-slot, -12.5, slot * 2, 5, 2.5);
    g.fillStyle = 'rgba(8,10,16,.9)'; g.fill();
    g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 0.9; g.stroke();
    // Bagian depan pengait masuk ke dalam lubang
    g.save(); g.translate(0, -46);
    g.beginPath(); g.rect(-12, 14, 24, 22); g.clip();
    g.strokeStyle = metal; g.lineWidth = 2.6;
    g.beginPath(); g.moveTo(0, 22); g.bezierCurveTo(9, 25, 8, 40, 0, 40); g.stroke();
    g.restore();
    g.restore();
  };

  const person = () => { if (man.naturalWidth) g.drawImage(man, 0, 0); };

  const draw = (t) => {
    // Tiupan angin: kuat di awal lalu mereda perlahan
    const age = gust ? (performance.now() - gust) / 2000 : 1;
    const wind = age < 1 && !grab ? Math.sin(Math.PI * Math.min(1, age * 1.6 + 0.1)) * (1 - age) : 0;
    if (slide && !grab) {
      // Ditarik pelan keluar dari saku
      const p = Math.min(1, (performance.now() - slide) / 800), e = p * p * (3 - 2 * p);
      const x = POCKET.x + Math.sin(p * Math.PI * 3) * 5 * (1 - p), y = POCKET.y - 112 * e;
      c.vx = x - c.x; c.vy = y - c.y; c.x = x; c.y = y; c.spin = 0;
    } else if (!grab) {
      const to = pocket ? POCKET : CLIP;
      c.vx += wind * (0.75 + Math.sin(t / 230) * 1.1 + Math.sin(t / 97) * 0.35);
      c.vy -= wind * (0.3 + Math.abs(Math.sin(t / 310)) * 0.45);
      c.spin += wind * Math.sin(t / 340) * 0.007;
      c.vx = (c.vx + (to.x - c.x) * 0.03) * 0.9;
      c.vy = (c.vy + (to.y - c.y) * 0.03) * 0.9;
      c.x += c.vx; c.y += c.vy;
      c.spin = (c.spin + (c.goal - c.turn) * (window.idCardHold ? 0.045 : 0.018)) * (window.idCardHold ? 0.84 : 0.9);
    }
    c.turn += c.spin;
    if (grab) c.spin *= 0.8;
    c.s += ((pocket && !grab ? 0.19 : 0.24) - c.s) * 0.12;

    g.clearRect(0, 0, 709, 831);
    person();
    for (const r of straps) {
      const p = r.pts;
      p.forEach((n, i) => {
        const x = n.x + (n.x - n.ox) * 0.88, y = n.y + (n.y - n.oy) * 0.88 + 0.6;
        n.ox = n.x; n.oy = n.y; n.x = x + wind * Math.sin(t / 180 + i * 0.6) * 0.8; n.y = y;
      });
      for (let k = 0; k < 20; k++) {
        Object.assign(p[0], r.a); p[N].x = c.x; p[N].y = c.y;
        if (grab && grab.r === r) { p[grab.node].x = grab.x; p[grab.node].y = grab.y; }
        for (let i = 0; i < N; i++) {
          const a = p[i], b = p[i + 1], dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
          if (len <= r.seg) continue;
          const f = (len - r.seg) / len / 2;
          a.x += dx * f; a.y += dy * f; b.x -= dx * f; b.y -= dy * f;
        }
      }
      Object.assign(p[0], r.a); p[N].x = c.x; p[N].y = c.y;
      ribbon(g, p, 13);
    }
    card(t);
    // Kain saku digambar lagi di depan kartu
    if (pocket && !grab && man.naturalWidth) {
      g.save();
      g.drawImage(man, 318, 458, 122, 130, 318, 458, 122, 130);
      g.strokeStyle = 'rgba(120,125,140,.55)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(322, 459); g.quadraticCurveTo(378, 466, 436, 456); g.stroke();
      g.restore();
    }
    loop = (on && !calm) || grab || slide || wind ? requestAnimationFrame(draw) : 0;
  };
  const redraw = () => { if (!loop) loop = requestAnimationFrame(draw); };
  [man, photo, dream].forEach((i) => {
    const sync = () => { face(0); face(1); redraw(); };
    i.addEventListener('load', sync);
    if (i.complete && i.naturalWidth) sync();
  });
  new IntersectionObserver(([en]) => { on = en.isIntersecting; if (on) redraw(); }).observe(cv);

  const point = (e) => { const b = cv.getBoundingClientRect(); return { x: (e.clientX - b.left) * 709 / b.width, y: (e.clientY - b.top) * 831 / b.height }; };
  cv.addEventListener('pointerdown', (e) => {
    const p = point(e);
    if (Math.abs(p.x - c.x) < 170 * c.s + 14 && p.y > c.y - 8 && p.y < c.y + 520 * c.s + 56) grab = { dx: p.x - c.x, dy: p.y - c.y, sx: p.x, sy: p.y, last: p.x };
    else for (const r of straps) {
      const node = r.pts.findIndex((n, i) => i > 0 && i < N && Math.hypot(n.x - p.x, n.y - p.y) < 28);
      if (node > 0) { grab = { r, node, ...p }; break; }
    }
    if (!grab) return;
    cv.setPointerCapture(e.pointerId);
    sfx('beep', 2400, 0.12, 0.08, 1700);
    redraw();
  });
  cv.addEventListener('pointermove', (e) => {
    if (!grab) return;
    const p = point(e);
    if (grab.r) { Object.assign(grab, p); return; }
    c.vx = p.x - grab.dx - c.x; c.vy = p.y - grab.dy - c.y; c.x += c.vx; c.y += c.vy;
    c.spin = (p.x - grab.last) * 0.012; grab.last = p.x;
  });
  const release = (e) => {
    if (!grab) return;
    const p = point(e);
    if (!grab.r) {
      const tap = Math.hypot(p.x - grab.sx, p.y - grab.sy) < 8;
      if (tap) openView();
      else {
        c.goal = Math.round((c.turn + c.spin * 14) / Math.PI) * Math.PI;
        pocket = p.x > 310 && p.x < 460 && p.y > 400 && p.y < 610;
      }
    }
    grab = null;
    sfx('hiss', 1800, 0.3, 0.2, 400);
    redraw();
  };
  cv.addEventListener('pointerup', release);
  cv.addEventListener('pointercancel', release);
  cv.tabIndex = 0;
  cv.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') openView();
    else if (e.key === ' ') pocket = !pocket;
    else return;
    e.preventDefault(); redraw();
  });

  // Animasi pembuka otomatis: di kantong -> keluar -> bolak-balik sekali -> selesai, tetap sambil scroll
  if (!calm) (async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    let touched = false;
    pocket = true; c.x = POCKET.x; c.y = POCKET.y; c.s = 0.19; c.turn = 0; c.goal = 0;
    redraw();

    const inView = () => {
      const b = cv.getBoundingClientRect();
      return b.top < innerHeight * 0.88 && b.bottom > innerHeight * 0.12;
    };
    cv.addEventListener('pointerdown', () => {
      touched = true;
      window.idCardActive = false;
      slide = 0; gust = 0; // disentuh: hentikan gerakan otomatis
    }, { once: true });

    const built = () => !window.PageBuilder || (
      cv.closest('.hero__media')?.classList.contains('bld-done') &&
      !cv.style.opacity &&
      cv.style.visibility !== 'hidden' &&
      !document.querySelector('.bld-mosaic')
    );
    while (!touched && !(built() && inView() && man.naturalWidth)) { window.idCardHold = inView(); await wait(80); }
    if (touched) { window.idCardHold = false; return; }
    window.idCardHold = true;

    window.idCardActive = true;
    await wait(150);

    // Keluar saku -> tertiup angin -> membalik sekali -> tenang
    const steps = [
      [() => { slide = performance.now(); }, 850],
      [() => { slide = 0; pocket = false; gust = performance.now(); }, 900],
      [() => { c.goal = Math.PI * 2; }, 1100],
      [() => { c.turn -= Math.PI * 2; c.goal = 0; }, 300]
    ];
    for (const [act, ms] of steps) {
      if (touched) break;
      act();
      sfx('hiss', 1800, 0.25, 0.1, 400);
      redraw();
      await wait(ms);
    }
    // Review singkat: kartu diperbesar, tampil depan -> belakang -> depan, lalu ditutup
    if (!touched) {
      openView();
      for (const [turnBy, ms] of [[0, 1300], [180, 1400], [180, 700]]) {
        if (!view.open) break; // pengunjung menutupnya sendiri
        deg += turnBy;
        show();
        await wait(ms);
      }
      if (view.open) view.close();
    }
    slide = 0;
    window.idCardActive = false;
    window.idCardHold = false;
  })();

  // Tampilan besar ID card: berputar masuk, klik untuk membalik
  const css = document.head.appendChild(document.createElement('style'));
  css.textContent = `.idview{border:0;padding:0;background:transparent;width:100vw;height:100vh;max-width:none;max-height:none}
.idview[open]{display:grid;place-items:center;cursor:default}
.idview::backdrop{background:rgba(5,6,10,.88);backdrop-filter:blur(8px)}
.idview__stage{touch-action:none;user-select:none;perspective:1200px;width:min(280px,72vw,42vh);aspect-ratio:340/520;cursor:grab}
.idview__card{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.idview__card canvas{position:absolute;inset:0;width:100%;height:100%;backface-visibility:hidden;border-radius:22px;box-shadow:0 30px 70px rgba(0,0,0,.6)}
.idview__card canvas+canvas{transform:rotateY(180deg)}
.idview__plastic{position:absolute;inset:-46px -12px -12px;border-radius:20px;pointer-events:none;backface-visibility:hidden;transform:translateZ(3px);border:1.5px solid rgba(255,255,255,.6);box-shadow:inset 0 0 0 6px rgba(255,255,255,.07),inset 0 0 0 7px rgba(255,255,255,.22),0 2px 8px rgba(0,0,0,.35);background:linear-gradient(115deg,transparent 28%,rgba(255,255,255,.26) 37%,rgba(255,255,255,.03) 43%,rgba(255,255,255,.13) 50%,transparent 55%),rgba(205,225,245,.07)}
.idview__plastic:last-child{transform:rotateY(180deg) translateZ(3px)}
.idview__plastic::before{content:"";position:absolute;top:12px;left:calc(50% - 26px);width:52px;height:10px;border-radius:5px;background:rgba(5,6,10,.75);border:1px solid rgba(255,255,255,.5)}
.idview__stage{position:relative;margin-top:70px}
.idview__stage::before{content:"";position:absolute;left:calc(50% - 15px);bottom:calc(100% + 66px);width:30px;height:50vh;z-index:2;background:linear-gradient(90deg,#08122b,#1b3163 35%,#14264d 70%,#070f24);box-shadow:0 4px 10px rgba(0,0,0,.5)}
.idview__stage::after{content:"";position:absolute;left:calc(50% - 9px);bottom:calc(100% + 27px);width:18px;height:42px;z-index:2;pointer-events:none;border-radius:3px 3px 9px 9px;background:linear-gradient(90deg,#5d636b,#f4f6f8 35%,#9aa1a9 62%,#4b5056);clip-path:polygon(0 0,100% 0,100% 35%,72% 45%,72% 100%,28% 100%,28% 45%,0 35%);box-shadow:0 3px 6px #0008}
.idview__x{position:fixed;top:18px;right:18px;width:44px;height:44px;border-radius:50%;border:1px solid #fff6;background:#0008;color:#fff;font-size:22px;cursor:pointer}`;
  const view = document.body.appendChild(document.createElement('dialog'));
  view.className = 'idview';
  view.innerHTML = '<button type="button" class="idview__x" aria-label="Close">×</button><div class="idview__stage"><div class="idview__card"></div></div>';
  const stage = view.querySelector('.idview__stage'), big = view.querySelector('.idview__card');
  big.append(...sides);
  big.insertAdjacentHTML('beforeend', '<i class="idview__plastic"></i><i class="idview__plastic"></i>');
  let deg = 0, turn = null, opened = 0;
  const show = () => { big.style.transform = `rotateY(${deg}deg)`; };
  const openView = () => {
    deg = Math.cos(c.turn) < 0 ? 180 : 0; show();
    opened = performance.now();
    view.showModal();
    if (!calm) big.animate([{ transform: `rotateY(${deg}deg) scale(.3)`, opacity: 0 }, { transform: `rotateY(${deg}deg)`, opacity: 1 }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' });
  };
  stage.addEventListener('pointerdown', (e) => {
    turn = { x: e.clientX, deg };
    stage.setPointerCapture(e.pointerId);
    big.style.transition = 'none';
  });
  stage.addEventListener('pointermove', (e) => {
    if (turn) { deg = turn.deg + (e.clientX - turn.x) * 0.7; show(); }
  });
  const drop = () => {
    if (!turn) return;
    turn = null;
    big.style.transition = '';
    deg = Math.round(deg / 180) * 180; show();
  };
  stage.addEventListener('pointerup', drop);
  stage.addEventListener('pointercancel', drop);
  view.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { deg += e.key === 'ArrowLeft' ? -180 : 180; show(); }
  });
  view.addEventListener('click', (e) => { if (performance.now() - opened > 400 && (e.target === view || e.target.closest('.idview__x'))) view.close(); });

  /* LATAR VANTA FOG: kabut navy dengan semburat kuning (setelah halaman pertama) */
  const sky = document.getElementById('vantaBg');
  if (sky) {
    const hero = document.getElementById('hero');
    let fog = null;
    const colors = () => (document.documentElement.dataset.theme === 'light'
      ? { highlightColor: 0xffe58a, midtoneColor: 0xc9d6ff, lowlightColor: 0xe8eeff, baseColor: 0xf7f8fc }
      : { highlightColor: 0x8a6d1f, midtoneColor: 0x1e3a8a, lowlightColor: 0x0b1530, baseColor: 0x05070f });
    const sync = () => {
      const on = !hero || hero.getBoundingClientRect().bottom < innerHeight * 0.72;
      sky.classList.toggle('is-active', on);
      if (on && !fog && !calm && window.VANTA && window.VANTA.FOG) {
        try {
          fog = window.VANTA.FOG({ el: sky, THREE: window.THREE, mouseControls: true, touchControls: false, gyroControls: false, blurFactor: 0.65, speed: 1.1, zoom: 0.8, ...colors() });
        } catch (err) { console.warn('Vanta tidak bisa dijalankan:', err); }
      }
    };
    new MutationObserver(() => { if (fog) fog.setOptions(colors()); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    addEventListener('scroll', sync, { passive: true });
    addEventListener('load', sync);
    sync();
  }

  /* ------------------------------------------------------------------------
     SPOTLIGHT CARD, 3D TILT (ID CARD & FOTO) & ICON TOUCH MOTION
     ------------------------------------------------------------------------ */
  const SPOTLIGHT_SEL = '.tool-card,.ai-card,.expertise-card,.project-card,.spec-item,.channel-card,.timeline-item';
  const TILT_SEL = '.project-card__media,.cinema-device,.tool-card,.ai-card,.modal__media';

  const decorateCards = () => {
    document.querySelectorAll(SPOTLIGHT_SEL).forEach((el) => el.classList.add('spotlight-card'));
    document.querySelectorAll(TILT_SEL).forEach((el) => el.classList.add('tilt-card'));
  };
  decorateCards();
  new MutationObserver(decorateCards).observe(document.getElementById('main-content') || document.body, { childList: true, subtree: true });

  // Spotlight cursor tracking
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest?.('.spotlight-card');
    if (card) {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
      card.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
    }

    if (!calm) {
      const tiltEl = e.target.closest?.('.tilt-card');
      if (tiltEl) {
        const r = tiltEl.getBoundingClientRect();
        const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
        const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
        tiltEl.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
        tiltEl.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
        tiltEl.style.transform = `perspective(900px) rotateX(${(-ny * 8).toFixed(2)}deg) rotateY(${(nx * 10).toFixed(2)}deg) translateZ(4px)`;
        tiltEl.classList.add('is-tilting');
      }
    }
  }, { passive: true });

  document.addEventListener('pointerout', (e) => {
    const tiltEl = e.target.closest?.('.tilt-card');
    if (tiltEl && !tiltEl.contains(e.relatedTarget)) {
      tiltEl.style.transform = '';
      tiltEl.classList.remove('is-tilting');
    }
  });

  // 3D Tilt khusus bagian ID Card (.profil2 & .hero__media) saat kursor bergerak
  const heroMedia = cv.closest('.hero__media');
  if (heroMedia && !calm) {
    heroMedia.style.perspective = '1100px';
    cv.style.transition = 'transform 0.25s cubic-bezier(.22,1,.36,1)';
    heroMedia.addEventListener('pointermove', (e) => {
      if (grab) return;
      const r = cv.getBoundingClientRect();
      const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
      const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
      cv.style.transform = `rotateX(${(-ny * 9).toFixed(2)}deg) rotateY(${(nx * 11).toFixed(2)}deg) scale(1.015)`;
    }, { passive: true });
    heroMedia.addEventListener('pointerleave', () => {
      cv.style.transform = '';
    });
  }

  // Motion saat ikon disentuh / diklik (Windows, iOS, Android)
  const ICON_TRIGGERS = '.tool-card,.ai-card,.social-icon,.control-btn,.expertise-card,.channel-card,.btn,.radial-node';
  const popIcon = (el) => {
    if (!el || calm) return;
    el.classList.remove('is-icon-pop');
    void el.offsetWidth;
    el.classList.add('is-icon-pop');
    setTimeout(() => el.classList.remove('is-icon-pop'), 580);
  };
  document.addEventListener('pointerdown', (e) => {
    const t = e.target.closest?.(ICON_TRIGGERS);
    if (t) popIcon(t);
  }, { passive: true });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initVantaAndSatellites);
  else initVantaAndSatellites();
})();
