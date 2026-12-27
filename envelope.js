// What I Do = iPhone 17 Pro Max 3D + Glassmorphism + Radial Sidebar otomatis
// Selected Work = Cinema Roll Landscape + Thumbnail cerah + Daftar Isi Glassmorphism
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || sessionStorage.getItem('noAnim') === '1';
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  const setupPhoneAndRadial = () => {
    const grid = document.getElementById('expertiseGrid');
    if (!grid) return;
    const cards = () => [...grid.querySelectorAll('.expertise-card')];
    let i = 0, stopped = false, played = false;

    const stage = document.createElement('div');
    stage.className = 'phone-stage';
    const layout = document.createElement('div');
    layout.className = 'whatido-stage';

    const holder = document.createElement('div');
    holder.className = 'phone-3d';
    const phone = document.createElement('div');
    phone.className = 'phone';
    phone.innerHTML = `
      <span class="phone__btn phone__btn--action" aria-hidden="true"></span>
      <span class="phone__btn phone__btn--vol1" aria-hidden="true"></span>
      <span class="phone__btn phone__btn--vol2" aria-hidden="true"></span>
      <span class="phone__btn phone__btn--power" aria-hidden="true"></span>
      <span class="phone__btn phone__btn--cam" aria-hidden="true"></span>
      <div class="phone__screen">
        <div class="phone__status" aria-hidden="true">
          <span class="phone__time">09:41</span>
          <span class="phone__island"><span class="phone__lens"></span></span>
          <span class="phone__sys">
            <svg viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="5" y="5.5" width="3" height="6.5" rx=".8"/><rect x="10" y="3" width="3" height="9" rx=".8"/><rect x="15" y="0" width="3" height="12" rx=".8"/></svg>
            <span class="phone__5g">5G</span>
            <svg viewBox="0 0 24 12" fill="none"><rect x=".7" y="1" width="19.5" height="10" rx="2.6" stroke="currentColor" stroke-width="1.3"/><rect x="2.5" y="2.8" width="14.5" height="6.4" rx="1.3" fill="currentColor"/><path d="M21.8 4.2v3.6a1.5 1.5 0 0 0 0-3.6Z" fill="currentColor"/></svg>
          </span>
        </div>
        <div class="phone__topbar">
          <div class="phone__topbar-row">
            <span class="phone__app-label">EXPERTISE // RADIAL</span>
            <span class="phone__counter" id="phoneCounter">01 / 10</span>
          </div>
          <div class="phone__progress"><div class="phone__progress-fill" id="phoneProgressFill"></div></div>
        </div>
        <div class="phone__home" aria-hidden="true"></div>
        <div class="phone__glare" aria-hidden="true"></div>
      </div>
    `;
    const screen = phone.querySelector('.phone__screen');
    const homeBar = screen.querySelector('.phone__home');

    // Radial Sidebar di samping iPhone
    const radial = document.createElement('aside');
    radial.className = 'radial-sidebar';
    radial.setAttribute('aria-label', 'Radial Skill Sidebar');
    radial.innerHTML = `
      <div class="radial-ring" aria-hidden="true"></div>
      <button type="button" class="radial-orb" id="radialOrbBtn" aria-expanded="false" aria-label="Toggle radial skill menu" data-cursor="interactive">
        <i data-lucide="compass" class="radial-orb__icon" aria-hidden="true"></i>
        <span class="radial-orb__label">SKILLS</span>
        <span class="radial-orb__sub" id="radialOrbSub">RADIAL</span>
      </button>
      <ul class="radial-nodes" id="radialNodes"></ul>
      <div class="radial-caption" id="radialCaption">Select a skill</div>
      <svg class="radial-cursor" id="radialCursor" viewBox="0 0 14 19" aria-hidden="true">
        <path d="M1 1V16L4.8 12.5L7.5 18L10.3 16.7L7.6 11.4H13Z"/>
      </svg>
    `;

    const dots = document.createElement('ol');
    dots.className = 'phone-dots';

    grid.before(stage);
    
    screen.insertBefore(grid, homeBar); // kartu masuk ke layar HP
    holder.append(phone);
    layout.append(holder, radial);
    stage.append(layout, dots);
    grid.classList.add('cw', 'expertise-grid');

    const counterEl = screen.querySelector('#phoneCounter');
    const progressEl = screen.querySelector('#phoneProgressFill');
    const orbBtn = radial.querySelector('#radialOrbBtn');
    const orbSub = radial.querySelector('#radialOrbSub');
    const nodesList = radial.querySelector('#radialNodes');
    const captionEl = radial.querySelector('#radialCaption');
    const demoCursor = radial.querySelector('#radialCursor');
    const pad2 = (n) => String(n).padStart(2, '0');

    const timeEl = screen.querySelector('.phone__time');
    if (timeEl) {
      const d = new Date();
      timeEl.textContent = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
    }

    const setActiveVisual = (idx) => {
      const list = cards();
      if (!list.length) return;
      i = Math.max(0, Math.min(list.length - 1, idx));
      list.forEach((c, k) => c.classList.toggle('is-focus', k === i));
      [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
      [...nodesList.children].forEach((n, k) => n.classList.toggle('is-active', k === i));
      if (counterEl) counterEl.textContent = `${pad2(i + 1)} / ${pad2(list.length)}`;
      if (orbSub) orbSub.textContent = `${pad2(i + 1)} / ${pad2(list.length)}`;
      if (captionEl) captionEl.textContent = list[i]?.querySelector('h3')?.textContent || '';
      if (progressEl) {
        const pct = ((i + 1) / Math.max(1, list.length)) * 100;
        progressEl.style.width = `${pct}%`;
      }
    };

    const scrollToCard = (idx) => {
      const list = cards();
      const target = list[idx];
      if (!target) return;
      setActiveVisual(idx);
      const left = target.offsetLeft - (grid.clientWidth - target.offsetWidth) / 2;
      grid.scrollTo({ left: Math.max(0, left), behavior: calm ? 'auto' : 'smooth' });
    };

    const positionRadialNodes = () => {
      const nodes = [...nodesList.children];
      const radius = Math.min(radial.clientWidth, radial.clientHeight) * 0.36 || 115;
      nodes.forEach((node, idx) => {
        const angle = (-90 + (360 / Math.max(1, nodes.length)) * idx) * (Math.PI / 180);
        const rx = Math.cos(angle) * radius;
        const ry = Math.sin(angle) * radius;
        node.style.setProperty('--rx', `${rx.toFixed(1)}px`);
        node.style.setProperty('--ry', `${ry.toFixed(1)}px`);
      });
    };

    const toggleRadial = (force) => {
      const open = typeof force === 'boolean' ? force : !radial.classList.contains('is-open');
      radial.classList.toggle('is-open', open);
      orbBtn.setAttribute('aria-expanded', String(open));
      if (open) positionRadialNodes();
    };

    orbBtn.addEventListener('click', (e) => {
      if (e.isTrusted) {
        stopped = true;
        demoCursor.classList.remove('is-on');
      }
      toggleRadial();
    });

    const prepare = () => {
      const list = cards();
      list.forEach((c) => {
        if (window.ScrollTrigger) window.ScrollTrigger.getAll().forEach((s) => s.trigger === c && s.kill());
        if (window.gsap) window.gsap.killTweensOf(c);
        c.classList.remove('reveal-up');
        c.removeAttribute('style');
      });

      dots.replaceChildren(...list.map((c, n) => {
        const li = document.createElement('li');
        const b = li.appendChild(document.createElement('button'));
        b.type = 'button';
        const title = c.querySelector('h3')?.textContent || `Skill ${n + 1}`;
        b.setAttribute('aria-label', title);
        b.onclick = () => {
          stopped = true;
          demoCursor.classList.remove('is-on');
          grid.classList.add('is-manual');
          scrollToCard(n);
        };
        return li;
      }));

      nodesList.replaceChildren(...list.map((c, n) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'radial-node';
        btn.setAttribute('data-cursor', 'interactive');
        const title = c.querySelector('h3')?.textContent || `Skill ${n + 1}`;
        const iconEl = c.querySelector('.expertise-card__icon');
        const iconName = iconEl?.getAttribute('data-lucide') || 'cpu';
        btn.setAttribute('aria-label', `${pad2(n + 1)} ${title}`);
        btn.innerHTML = `<i data-lucide="${iconName}" aria-hidden="true"></i><span class="radial-node__num">${pad2(n + 1)}</span>`;
        btn.onclick = () => {
          stopped = true;
          demoCursor.classList.remove('is-on');
          grid.classList.add('is-manual');
          toggleRadial(true);
          scrollToCard(n);
        };
        return btn;
      }));

      if (window.lucide) window.lucide.createIcons();
      positionRadialNodes();
      setActiveVisual(0);
    };

    window.addEventListener('resize', positionRadialNodes, { passive: true });
    grid.addEventListener('scroll', () => {
      if (!stopped) return;
      const list = cards();
      const center = grid.scrollLeft + grid.clientWidth / 2;
      let bestIdx = 0, bestDist = Infinity;
      list.forEach((c, idx) => {
        const dist = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
        if (dist < bestDist) { bestDist = dist; bestIdx = idx; }
      });
      if (bestIdx !== i) setActiveVisual(bestIdx);
    }, { passive: true });

    ['pointerdown', 'wheel', 'touchstart'].forEach((ev) => {
      grid.addEventListener(ev, () => {
        stopped = true;
        demoCursor.classList.remove('is-on');
        grid.classList.add('is-manual');
      }, { passive: true });
    });

    if (matchMedia('(hover: hover) and (pointer: fine)').matches && !calm) {
      stage.addEventListener('pointermove', (e) => {
        const b = stage.getBoundingClientRect();
        const nx = (e.clientX - b.left) / b.width - 0.5;
        const ny = (e.clientY - b.top) / b.height - 0.5;
        holder.style.setProperty('--ry', `${(nx * 14).toFixed(2)}deg`);
        holder.style.setProperty('--rx', `${(-ny * 10).toFixed(2)}deg`);
      });
      stage.addEventListener('pointerleave', () => {
        holder.style.setProperty('--ry', '0deg');
        holder.style.setProperty('--rx', '0deg');
      });
    }

    const moveDemoCursor = (targetEl) => {
      const rb = radial.getBoundingClientRect();
      const tb = targetEl.getBoundingClientRect();
      const x = tb.left - rb.left + tb.width * 0.55;
      const y = tb.top - rb.top + tb.height * 0.55;
      demoCursor.classList.add('is-on');
      demoCursor.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };

    // Setelah membangun selesai: HP 3D masuk -> kursor membuka Radial Sidebar -> menunjuk skill 01..10 berurutan
    if (!calm) {
      (async () => {
        const built = () => !window.PageBuilder || stage.classList.contains('bld-done');
        const inView = () => {
          const b = stage.getBoundingClientRect();
          return b.top < innerHeight * 0.78 && b.bottom > innerHeight * 0.22;
        };

        while (!stopped && !(built() && inView())) await sleep(90);
        if (stopped) return;

        played = true;
        stage.classList.add('is-in');
        window.slow = window.slow || {};
        window.slow.expertiseGrid = true;

        await sleep(300);
        if (stopped) { window.slow.expertiseGrid = false; return; }

        // Arahkan kursor ke tombol orb & buka Radial Sidebar secara otomatis
        moveDemoCursor(orbBtn);
        await sleep(240);
        if (stopped) { window.slow.expertiseGrid = false; return; }
        orbBtn.animate([{ transform: 'scale(1)' }, { transform: 'scale(.9)' }, { transform: 'scale(1.04)' }], { duration: 260 });
        toggleRadial(true);
        await sleep(300);

        // Arahkan kursor satu per satu ke skill 01..10 berurutan
        const nodes = [...nodesList.children];
        for (let idx = 0; idx < nodes.length; idx++) {
          if (stopped) break;
          positionRadialNodes();
          moveDemoCursor(nodes[idx]);
          scrollToCard(idx);
          await sleep(300);
        }

        demoCursor.classList.remove('is-on');
        window.slow.expertiseGrid = false;
      })();
    } else {
      stage.classList.add('is-in');
      toggleRadial(true);
    }

    prepare();
    new MutationObserver(prepare).observe(grid, { childList: true });
  };

  const setupProjectReel = () => {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;
    const cards = () => [...grid.querySelectorAll('.project-card')];
    let i = 0, stopped = false, played = false, lastStep = 0;

    const stage = document.createElement('div');
    stage.className = 'reel-wrap';
    const device = document.createElement('div');
    device.className = 'cinema-device';
    const screen = document.createElement('div');
    screen.className = 'cinema-device__screen';
    const hud = document.createElement('div');
    hud.className = 'cinema-device__hud';
    hud.innerHTML = '<span class="cinema-device__dot" aria-hidden="true"></span><span>CINEMA ROLL</span><span id="reelHudCount">01 / 06</span>';
    const dots = document.createElement('ol');
    dots.className = 'reel-toc';
    grid.before(stage);
    screen.append(hud, grid);
    device.append(screen);
    stage.append(device, dots);
    grid.classList.add('reel');

    const hudCount = hud.querySelector('#reelHudCount');
    const pad2 = (n) => String(n).padStart(2, '0');
    const size = () => grid.clientHeight || 1;
    const mark = (n) => {
      i = n;
      [...dots.children].forEach((d, k) => d.classList.toggle('on', k === n));
      if (hudCount) hudCount.textContent = `${pad2(n + 1)} / ${pad2(cards().length)}`;
    };
    const show = (n) => grid.scrollTo({ top: n * size(), behavior: calm ? 'auto' : 'smooth' });

    const prepare = () => {
      cards().forEach((c) => {
        if (window.ScrollTrigger) window.ScrollTrigger.getAll().forEach((s) => s.trigger === c && s.kill());
        if (window.gsap) window.gsap.killTweensOf(c);
        c.classList.remove('reveal-up');
        c.removeAttribute('style');
      });
      dots.replaceChildren(...cards().map((c, n) => {
        const li = document.createElement('li');
        const b = li.appendChild(document.createElement('button'));
        b.type = 'button';
        const title = c.querySelector('h3')?.textContent || `Project ${n + 1}`;
        b.textContent = title;
        b.setAttribute('aria-label', title);
        b.onclick = () => { stopped = true; show(n); };
        return li;
      }));
      mark(0);
    };

    grid.addEventListener('scroll', () => {
      const n = Math.round(grid.scrollTop / size());
      if (n !== i && dots.children[n]) mark(n);
    }, { passive: true });
    ['pointerdown', 'wheel', 'touchstart'].forEach((t) => grid.addEventListener(t, () => { stopped = true; }, { passive: true }));

    if (!calm) setInterval(() => {
      const b = stage.getBoundingClientRect();
      const firstCard = cards()[0];
      const built = !window.PageBuilder || (
        firstCard?.classList.contains('bld-done') &&
        !firstCard.querySelector('.bld-wall') &&
        dots.classList.contains('bld-done')
      );
      const seen = built && b.top < innerHeight * 0.72 && b.bottom > innerHeight * 0.28;
      if (seen && !played) {
        played = true;
        lastStep = performance.now() + 200;
      }
      const running = seen && !stopped && i < cards().length - 1;
      window.slow = window.slow || {};
      window.slow.projectsGrid = running;
      if (running && performance.now() - lastStep > 420) {
        lastStep = performance.now();
        show(i + 1);
      }
    }, 80);

    prepare();
    new MutationObserver(prepare).observe(grid, { childList: true });
  };

  const start = () => {
    setupPhoneAndRadial();
    setupProjectReel();
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

// Penutup: kartu profil sosial tampil satu per satu saat sampai di paling bawah
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || sessionStorage.getItem('noAnim') === '1') return;
  const LIST = [
    ['github', 'GitHub', '@abeexe', 'https://github.com/abeexe', '#24292f'],
    ['linkedin', 'LinkedIn', 'Abimanyu Erwantama', 'https://www.linkedin.com/in/abimanyu-erwantama-88191043a/', '#0a66c2'],
    ['instagram', 'Instagram', '@manyu.e', 'https://www.instagram.com/manyu.e/', '#a1306f'],
    ['tiktok', 'TikTok', '@mnyu.erw', 'https://www.tiktok.com/@mnyu.erw', '#111111']
  ];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  const play = async () => {
    const box = document.body.appendChild(document.createElement('dialog'));
    box.className = 'social';
    box.innerHTML = '<button type="button" class="social__x" aria-label="Close">×</button><div class="social__stage"></div>';
    box.querySelector('button').onclick = () => box.close();
    box.addEventListener('close', () => box.remove());
    box.showModal();
    const stage = box.querySelector('.social__stage');
    for (const [id, name, handle, url, color] of LIST) {
      if (!box.open) return;
      const card = document.createElement('a');
      card.className = 'social__card';
      card.href = url;
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
      card.style.setProperty('--c', color);
      card.innerHTML = `<span class="social__bar">${url.replace('https://www.', '').replace('https://', '')}</span>
        <span class="social__body"><img class="social__avatar" src="assets/images/profile.webp" alt=""><strong>${handle}</strong><span>${name}</span><em>Buka profil ↗</em></span>`;
      // Kalau ada screenshot profil asli, tampilkan itu
      const shot = new Image();
      shot.onload = () => { shot.className = 'social__shot'; card.querySelector('.social__body').replaceChildren(shot); };
      shot.src = `assets/images/social/${id}.jpg`;
      stage.replaceChildren(card);
      await wait(1300);
    }
    // Terakhir: keempat tautan sekaligus, supaya bisa dipilih
    if (!box.open) return;
    stage.innerHTML = '<div class="social__all">' + LIST.map(([, name, handle, url, color]) => `<a href="${url}" target="_blank" rel="noopener noreferrer" style="--c:${color}"><b>${name}</b><span>${handle}</span></a>`).join('') + '</div>';
  };

  const timer = setInterval(() => {
    const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 40;
    if (!bottom || scrollY < 100 || document.querySelector('dialog[open]')) return;
    clearInterval(timer);
    setTimeout(play, 600);
  }, 300);
})();
