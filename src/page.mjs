// Page template. Imported by build.mjs.
import { person, projectMeta } from './content.mjs';
import { brands } from './brands.mjs';

export function makePage({ t, head, langSwitch, socials, icon, esc }) {
  const n = t.nav;
  const brand = (k, cls = 'b') => {
    const b = brands[k];
    return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" style="--bc:#${b.hex}"><path d="${b.path}"/></svg>`;
  };

  // Letter-by-letter name (visual only; h1 keeps an accessible label)
  const split = (txt, base = 0) => txt.split(' ').map((w, wi) =>
    `<span class="w">${[...w].map((ch, ci) => `<span class="ch" style="--i:${base + wi * 6 + ci}">${esc(ch)}</span>`).join('')}</span>`).join(' ');

  // Orbit badges: [brand key, ring, angle]
  const orbit = [
    ['react', 'r1', 0], ['supabase', 'r1', 120], ['claude', 'r1', 240],
    ['typescript', 'r2', 30], ['openai', 'r2', 102], ['postgresql', 'r2', 174], ['vercel', 'r2', 246], ['salesforce', 'r2', 318],
  ];
  const orbitHtml = ['r1', 'r2'].map((r) => `
          <div class="ring ${r}">${orbit.filter((o) => o[1] === r).map(([k, , a]) =>
    `<span class="sat" style="--a:${a}deg" title="${brands[k].title}"><span class="sat-in">${brand(k)}</span></span>`).join('')}
          </div>`).join('');

  const marqueeKeys = ['react', 'typescript', 'javascript', 'node', 'supabase', 'postgresql', 'tailwind', 'vite', 'openai', 'claude', 'vercel', 'mercadopago', 'git', 'salesforce'];
  const marqueeItems = marqueeKeys.map((k) => `<li>${brand(k)}<span>${esc(brands[k].title)}</span></li>`).join('');

  const accents = { festcore: '#2dd4bf', lamonie: '#f0abfc', maljj: '#fbbf24', movacar: '#38bdf8', finora: '#a3e635', fitlevup: '#fb7185' };

  const dash = `
            <div class="mock" aria-hidden="true">
              <div class="mock-bar"><i></i><i></i><i></i><span>festcore.com.br/admin</span></div>
              <div class="mock-body">
                <div class="mock-kpis"><b><small>Leads</small>128</b><b><small>Bookings</small>42</b><b><small>Revenue</small>R$ 86k</b></div>
                <div class="mock-chart">${[38, 55, 46, 70, 62, 84, 76, 92].map((h, i) => `<span style="--h:${h}%;--i:${i}"></span>`).join('')}</div>
                <div class="mock-cal">${Array.from({ length: 21 }, (_, i) => `<span class="${[3, 6, 10, 11, 15, 19].includes(i) ? 'on' : ''}"></span>`).join('')}</div>
              </div>
            </div>`;

  const projects = projectMeta.map((p, i) => `
        <article class="card project${p.featured ? ' featured' : ''} reveal tilt" style="--c:${accents[p.id]};--d:${i * 70}ms">
          <span class="p-index" aria-hidden="true">0${i + 1}</span>
          <div class="p-body">
            <div class="project-top">
              <h3>${esc(p.name)}</h3>
              ${p.featured ? `<span class="badge">${icon('sparkles')}${t.projects.featured}</span>` : ''}
            </div>
            <p>${esc(t.projects.items[p.id])}</p>
            <ul class="tags">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
            <div class="project-links">
              <a href="${p.repo}" target="_blank" rel="noopener">${icon('github')}${t.projects.code}</a>
              ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">${icon('arrow-up-right')}${t.projects.live}</a>` : ''}
            </div>
          </div>${p.featured ? dash : ''}
        </article>`).join('') + `
        <a class="card project more reveal" href="${person.github}" target="_blank" rel="noopener" style="--d:${projectMeta.length * 70}ms">
          <div class="more-ico">${icon('github')}</div>
          <div><h3>${esc(t.projects.more)}</h3><p>${esc(t.projects.moreText)}</p></div>
          <span class="more-cta">${esc(t.projects.moreCta)}${icon('arrow-up-right', 'i sm')}</span>
        </a>`;

  const experience = t.experience.items.map((e, i) => `
        <li class="xp reveal" style="--d:${i * 80}ms">
          <div class="xp-head">
            <div>
              <h3>${e.link ? `<a href="${e.link}" target="_blank" rel="noopener">${esc(e.org)}${icon('arrow-up-right', 'i sm')}</a>` : esc(e.org)}</h3>
              <p class="xp-role">${esc(e.role)}</p>
            </div>
            ${e.period ? `<span class="xp-period">${esc(e.period)}</span>` : ''}
          </div>
          <ul class="xp-list">${e.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
        </li>`).join('');

  const skills = t.skills.groups.map((g, i) => `
        <div class="card skill reveal spot" style="--d:${i * 60}ms">
          <h3><span class="dot"></span>${esc(g.name)}</h3>
          <ul class="tags">${g.items.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        </div>`).join('');

  const head2 = (num, kicker, title, intro = '') => `
      <div class="section-head reveal">
        <p class="kicker"><span class="num">${num}</span><span class="bar"></span>${esc(kicker)}</p>
        <h2 class="h2-reveal">${esc(title)}</h2>${intro ? `<p class="section-intro">${esc(intro)}</p>` : ''}
      </div>`;

  const wa = `${person.whatsapp}?text=${encodeURIComponent(t.contact.whatsappText)}`;

  return `${head}
<body>
  <a class="skip" href="#main">Skip to content</a>
  <div class="fx" aria-hidden="true">
    <div class="aurora a1"></div><div class="aurora a2"></div><div class="aurora a3"></div>
    <div class="grid-bg"></div><div class="grain"></div>
  </div>
  <div class="cursor-glow" aria-hidden="true"></div>
  <div class="progress" aria-hidden="true"></div>

  <header class="topbar">
    <div class="wrap topbar-inner">
      <a class="brand" href="${t.path}" aria-label="Eduardo Kevin, home">
        <img class="brand-mark" src="/favicon.svg" width="34" height="34" alt="">
        <span class="brand-name">oeduardokvn</span>
      </a>
      <nav class="nav" id="nav" aria-label="Main">
        <a href="#about">${n.about}</a><a href="#experience">${n.experience}</a><a href="#projects">${n.projects}</a><a href="#skills">${n.skills}</a><a href="#contact">${n.contact}</a>
      </nav>
      ${langSwitch(t)}
      <button class="menu-btn" id="menuBtn" aria-label="Menu" aria-controls="nav" aria-expanded="false">${icon('menu')}</button>
    </div>
  </header>

  <main id="main">
    <section class="hero wrap" id="top">
      <div class="hero-text">
        <p class="status load" style="--d:100ms"><span class="pulse"></span>${esc(t.hero.status)}</p>
        <p class="hello load" style="--d:200ms">${esc(t.hero.hello)}</p>
        <h1 aria-label="Eduardo Kevin"><span aria-hidden="true">${split('Eduardo')}<br>${split('Kevin', 8)}</span></h1>
        <p class="role load" style="--d:700ms" data-decode>${esc(t.hero.role)}</p>
        <p class="lead load" style="--d:850ms">${esc(t.hero.lead)}</p>
        <p class="loc load" style="--d:950ms">${icon('map-pin', 'i sm')}${esc(t.hero.location)}</p>
        <div class="ctas load" style="--d:1050ms">
          <a class="btn primary magnetic" href="#projects"><span>${esc(t.hero.ctaProjects)}</span>${icon('arrow-right', 'i sm')}</a>
          <a class="btn magnetic" href="${t.cvFile}" download>${icon('download', 'i sm')}<span>${esc(t.hero.ctaCv)}</span></a>
          <a class="btn ghost" href="#contact">${esc(t.hero.ctaContact)}</a>
        </div>
        <div class="load" style="--d:1150ms">${socials(t)}</div>
      </div>

      <div class="hero-visual load" style="--d:300ms">
        <div class="orbit-stage" id="stage">
          <div class="disc"></div>${orbitHtml}
          <img class="portrait" src="/img/eduardo-kevin.webp" width="720" height="917" alt="Eduardo Kevin (oeduardokvn)" fetchpriority="high">
          <div class="chip chip-a">${icon('briefcase', 'i sm')}<span>${esc(t.hero.chipA)}</span></div>
          <div class="chip chip-b">${icon('sparkles', 'i sm')}<span>${esc(t.hero.chipB)}</span></div>
          <div class="chip chip-c"><span class="mono">@oeduardokvn</span></div>
        </div>
      </div>
      <a class="scroll-hint load" href="#about" style="--d:1400ms"><span class="mouse"><i></i></span>${esc(t.hero.scroll)}</a>
    </section>

    <section class="marquee" aria-label="Tech stack">
      <div class="marquee-track"><ul>${marqueeItems}</ul><ul aria-hidden="true">${marqueeItems}</ul></div>
    </section>

    <section class="section wrap" id="about">${head2('01', t.about.kicker, t.about.title)}
      <div class="about-grid">
        <div class="about-text reveal">${t.about.paragraphs.map((p) => `<p>${p}</p>`).join('')}</div>
        <ul class="stats">${t.about.stats.map((s, i) => `<li class="reveal spot" style="--d:${i * 90}ms"><strong data-count="${s.value}">${s.value}</strong><span>${esc(s.label)}</span></li>`).join('')}</ul>
      </div>
    </section>

    <section class="section wrap" id="experience">${head2('02', t.experience.kicker, t.experience.title)}
      <ol class="timeline" id="timeline">${experience}
      </ol>
    </section>

    <section class="section wrap" id="projects">${head2('03', t.projects.kicker, t.projects.title, t.projects.intro)}
      <div class="bento">${projects}
      </div>
    </section>

    <section class="section wrap" id="skills">${head2('04', t.skills.kicker, t.skills.title)}
      <div class="grid skills">${skills}
      </div>
      <div class="split">
        <div class="card reveal spot">
          <h3 class="with-icon">${icon('award')}${esc(t.certs.title)}</h3>
          <ul class="certs">${t.certs.items.map((c) => `<li><span class="issuer">${esc(c.issuer)}</span>${esc(c.name)}</li>`).join('')}</ul>
        </div>
        <div class="card reveal spot" style="--d:80ms">
          <h3 class="with-icon">${icon('graduation-cap')}${esc(t.certs.eduTitle)}</h3>
          <p class="muted">${esc(t.certs.education)}</p>
          <ul class="langs">${t.certs.languages.map((l) => `<li><span>${esc(l.name)}</span><span class="muted">${esc(l.level)}</span></li>`).join('')}</ul>
        </div>
      </div>
    </section>

    <section class="section wrap" id="contact">
      <div class="contact reveal">
        <div class="contact-in">
          <p class="kicker center"><span class="num">05</span><span class="bar"></span>${esc(t.contact.kicker)}</p>
          <h2 class="shine">${esc(t.contact.title)}</h2>
          <p class="section-intro">${esc(t.contact.text)}</p>
          <div class="ctas center">
            <a class="btn primary magnetic" href="${wa}" target="_blank" rel="noopener">${icon('whatsapp', 'i sm')}<span>WhatsApp</span></a>
            <a class="btn magnetic" href="${person.linkedin}" target="_blank" rel="noopener">${icon('linkedin', 'i sm')}<span>LinkedIn</span></a>
            <a class="btn magnetic" href="mailto:${person.email}">${icon('mail', 'i sm')}<span>${person.email}</span></a>
          </div>
          ${socials(t, 'socials center')}
        </div>
      </div>
    </section>
  </main>

  <footer class="footer wrap">
    <p>© ${new Date().getFullYear()} Eduardo Kevin · <span class="muted">oeduardokvn</span></p>
    <p class="muted">${esc(t.footer)}</p>
    ${langSwitch(t)}
  </footer>
  <a class="to-top" href="#top" aria-label="Back to top">${icon('arrow-up-right')}</a>
  <script src="/main.js" defer></script>
</body>
</html>
`;
}
