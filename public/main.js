(() => {
  document.documentElement.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sticky header border
  const bar = document.querySelector('.topbar');
  const onScroll = () => bar.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }));

  // Reveal on scroll
  const items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => io.observe(el));
  }

  // Active nav link
  const links = [...nav.querySelectorAll('a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const so = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => so.observe(s));
  }

  // Decode effect on the role line (same idea as the GitHub greeting)
  const el = document.querySelector('[data-decode]');
  if (el && !reduce) {
    const final = el.textContent;
    const glyphs = '!<>-_\\/[]{}=+*^?#$%&@0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const rand = () => glyphs[Math.floor(Math.random() * glyphs.length)];
    let frame = 0;
    const total = 42;
    const tick = () => {
      const progress = frame / total;
      const revealed = Math.floor(final.length * progress);
      let html = '';
      for (let i = 0; i < final.length; i++) {
        const ch = final[i];
        if (i < revealed || ch === ' ') html += ch === '<' ? '&lt;' : ch;
        else html += '<span class="scr">' + rand().replace('<', '&lt;') + '</span>';
      }
      el.innerHTML = html;
      if (frame++ < total) requestAnimationFrame(() => setTimeout(tick, 28));
      else el.textContent = final;
    };
    setTimeout(tick, 350);
  }
})();
