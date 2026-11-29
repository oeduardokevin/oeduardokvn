(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Scroll-driven bits (one rAF-throttled handler) ---------- */
  const bar = $('.topbar');
  const toTop = $('.to-top');
  const timeline = $('#timeline');
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    root.style.setProperty('--sp', max > 0 ? (y / max).toFixed(4) : 0);
    bar.classList.toggle('scrolled', y > 8);
    toTop.classList.toggle('show', y > innerHeight * 0.9);
    if (timeline && !reduce) {
      const r = timeline.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height));
      timeline.style.setProperty('--tp', p.toFixed(3));
    }
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const btn = $('#menuBtn');
  const nav = $('#nav');
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  $$('a', nav).forEach((a) => a.addEventListener('click', () => { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }));

  /* ---------- Count-up ---------- */
  const countUp = (el) => {
    const end = parseInt(el.dataset.count, 10);
    if (reduce || !end) return;
    const dur = 1400;
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 4)));
      if (k < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    requestAnimationFrame(step);
  };

  /* ---------- Reveal on scroll ---------- */
  const reveals = $$('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      $$('[data-count]', e.target).concat(e.target.matches('[data-count]') ? [e.target] : []).forEach(countUp);
      io.unobserve(e.target);
    }), { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
    reveals.forEach((el) => io.observe(el));
  }

  /* ---------- Active nav link ---------- */
  const links = $$('a', nav);
  if ('IntersectionObserver' in window) {
    const so = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    links.map((a) => $(a.getAttribute('href'))).filter(Boolean).forEach((s) => so.observe(s));
  }

  /* ---------- Decode effect on the role line ---------- */
  const role = $('[data-decode]');
  if (role && !reduce) {
    const final = role.textContent;
    const glyphs = '!<>-_/[]{}=+*^?#$%&@0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const rnd = () => glyphs[Math.floor(Math.random() * glyphs.length)];
    const esc = (c) => (c === '<' ? '&lt;' : c === '&' ? '&amp;' : c);
    const run = () => {
      let frame = 0;
      const total = 46;
      const tick = () => {
        const revealed = Math.floor(final.length * (frame / total));
        let html = '';
        for (let i = 0; i < final.length; i++) {
          const ch = final[i];
          html += i < revealed || ch === ' ' ? esc(ch) : '<span class="scr">' + esc(rnd()) + '</span>';
        }
        role.innerHTML = html;
        if (frame++ < total) setTimeout(tick, 30); else role.textContent = final;
      };
      tick();
    };
    setTimeout(run, 750);
    role.addEventListener('mouseenter', () => { if (role.textContent === final) run(); });
  }

  if (reduce) return;

  /* ---------- Pointer effects (desktop only) ---------- */
  if (finePointer) {
    document.body.classList.add('has-pointer');
    const glow = $('.cursor-glow');
    let mx = innerWidth / 2, my = innerHeight / 2, gx = mx, gy = my;
    addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
    const loop = () => {
      gx += (mx - gx) * 0.12; gy += (my - gy) * 0.12;
      glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      requestAnimationFrame(loop);
    };
    loop();

    // Card spotlight
    $$('.spot, .project').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });

    // 3D tilt on project cards
    $$('.tilt').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-4px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    // Magnetic buttons + inner light
    $$('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        el.style.setProperty('--bx', `${x}px`);
        el.style.setProperty('--by', `${y}px`);
        el.style.transform = `translate(${((x / r.width) - 0.5) * 10}px, ${((y / r.height) - 0.5) * 8}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    // Hero stage parallax
    const stage = $('#stage');
    const hero = $('.hero');
    if (stage && hero) {
      hero.addEventListener('pointermove', (e) => {
        const r = hero.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        stage.style.transform = `rotateY(${px * 10}deg) rotateX(${-py * 8}deg)`;
      });
      hero.addEventListener('pointerleave', () => { stage.style.transform = ''; });
    }
  }
})();
