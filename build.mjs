// Zero-dependency static site generator: node build.mjs  ->  dist/
import { mkdirSync, writeFileSync, cpSync, rmSync, readFileSync, existsSync } from 'node:fs';
import { i18n, LANGS, person, projectMeta, SITE_URL } from './src/content.mjs';
import { icons } from './src/icons.mjs';

const DIST = 'dist';
const BUILD_DATE = new Date().toISOString().slice(0, 10);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function icon(name, cls = 'i') {
  const ic = icons[name];
  if (!ic) throw new Error('missing icon ' + name);
  if (ic.type === 'fill') return `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${ic.path}"/></svg>`;
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic.inner}</svg>`;
}

const url = (p) => SITE_URL + p;

function jsonLd(t) {
  const sameAs = [person.github, person.linkedin, person.instagram, person.festcore];
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': SITE_URL + '/#person',
        name: person.name,
        alternateName: ['oeduardokvn', 'oeduardokevin', 'Eduardo Kevin oeduardokvn'],
        url: SITE_URL + '/',
        image: url('/img/avatar.jpg'),
        email: 'mailto:' + person.email,
        telephone: person.phoneE164,
        jobTitle: t.hero.role,
        description: t.description,
        address: { '@type': 'PostalAddress', addressLocality: 'Belo Horizonte', addressRegion: 'MG', addressCountry: 'BR' },
        worksFor: [
          { '@type': 'Organization', name: 'FestCore CRM', url: person.festcore },
          { '@type': 'Organization', name: 'Aveno' },
        ],
        knowsAbout: ['CRM', 'SaaS', 'Business process automation', 'Generative AI', 'AI agents', 'Prompt engineering', 'API integration', 'PostgreSQL', 'Supabase', 'React', 'TypeScript', 'Salesforce'],
        knowsLanguage: ['pt-BR', 'en'],
        sameAs,
      },
      {
        '@type': 'ProfilePage',
        '@id': url(t.path) + '#page',
        url: url(t.path),
        name: t.title,
        inLanguage: t.htmlLang,
        dateModified: BUILD_DATE,
        mainEntity: { '@id': SITE_URL + '/#person' },
      },
      {
        '@type': 'WebSite',
        '@id': SITE_URL + '/#website',
        url: SITE_URL + '/',
        name: 'Eduardo Kevin · oeduardokvn',
        alternateName: 'oeduardokvn',
        publisher: { '@id': SITE_URL + '/#person' },
      },
    ],
  };
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function head(t) {
  const alternates = LANGS.map((l) => `<link rel="alternate" hreflang="${i18n[l].htmlLang}" href="${url(i18n[l].path)}">`).join('\n  ');
  const verify = existsSync('google-site-verification.txt')
    ? `<meta name="google-site-verification" content="${esc(readFileSync('google-site-verification.txt', 'utf8').trim())}">` : '';
  return `<!doctype html>
<html lang="${t.htmlLang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(t.title)}</title>
  <meta name="description" content="${esc(t.description)}">
  <meta name="author" content="Eduardo Kevin">
  <meta name="keywords" content="oeduardokvn, Eduardo Kevin, oeduardokevin, CRM developer, SaaS, AI agents, automation, FestCore, Belo Horizonte">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#09090b">
  <link rel="canonical" href="${url(t.path)}">
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="${url('/')}">
  <meta property="og:type" content="profile">
  <meta property="og:site_name" content="Eduardo Kevin · oeduardokvn">
  <meta property="og:title" content="${esc(t.title)}">
  <meta property="og:description" content="${esc(t.description)}">
  <meta property="og:url" content="${url(t.path)}">
  <meta property="og:locale" content="${t.ogLocale}">
  <meta property="og:image" content="${url('/img/og.png')}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Eduardo Kevin (oeduardokvn), ${esc(t.hero.role)}">
  <meta property="profile:first_name" content="Eduardo">
  <meta property="profile:last_name" content="Kevin">
  <meta property="profile:username" content="oeduardokvn">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(t.title)}">
  <meta name="twitter:description" content="${esc(t.description)}">
  <meta name="twitter:image" content="${url('/img/og.png')}">
  ${verify}
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/img/avatar.jpg">
  <link rel="preload" as="image" href="/img/eduardo-kevin.webp" fetchpriority="high">
  <link rel="stylesheet" href="/styles.css">
  <script type="application/ld+json">${jsonLd(t)}</script>
</head>`;
}

function langSwitch(t) {
  return `<div class="lang" role="navigation" aria-label="Language">${LANGS.map((l) =>
    `<a href="${i18n[l].path}" hreflang="${i18n[l].htmlLang}" lang="${i18n[l].htmlLang}"${l === t.lang ? ' aria-current="true"' : ''}>${i18n[l].label}</a>`).join('')}</div>`;
}

function socials(t, cls = 'socials') {
  const wa = `${person.whatsapp}?text=${encodeURIComponent(t.contact.whatsappText)}`;
  const items = [
    ['linkedin', person.linkedin, 'LinkedIn'],
    ['github', person.github, 'GitHub'],
    ['whatsapp', wa, 'WhatsApp'],
    ['instagram', person.instagram, 'Instagram'],
    ['mail', 'mailto:' + person.email, 'Email'],
  ];
  return `<ul class="${cls}">${items.map(([ic, href, label]) =>
    `<li><a href="${href}" ${href.startsWith('http') ? 'target="_blank" rel="noopener me"' : ''} aria-label="${label}" title="${label}">${icon(ic)}</a></li>`).join('')}</ul>`;
}

function page(t) {
  const n = t.nav;
  const projects = projectMeta.map((p) => `
        <article class="card project${p.featured ? ' featured' : ''} reveal">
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
        </article>`).join('');

  const experience = t.experience.items.map((e) => `
        <li class="xp reveal">
          <div class="xp-head">
            <div>
              <h3>${e.link ? `<a href="${e.link}" target="_blank" rel="noopener">${esc(e.org)}${icon('arrow-up-right', 'i sm')}</a>` : esc(e.org)}</h3>
              <p class="xp-role">${esc(e.role)}</p>
            </div>
            ${e.period ? `<span class="xp-period">${esc(e.period)}</span>` : ''}
          </div>
          <ul class="xp-list">${e.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
        </li>`).join('');

  const skills = t.skills.groups.map((g) => `
        <div class="card skill reveal">
          <h3>${esc(g.name)}</h3>
          <ul class="tags">${g.items.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        </div>`).join('');

  return `${head(t)}
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="topbar">
    <div class="wrap topbar-inner">
      <a class="brand" href="${t.path}" aria-label="Eduardo Kevin, home"><span class="brand-mark">EK</span><span class="brand-name">oeduardokvn</span></a>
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
        <p class="hello">${esc(t.hero.hello)}</p>
        <h1>Eduardo Kevin</h1>
        <p class="role" data-decode>${esc(t.hero.role)}</p>
        <p class="lead">${esc(t.hero.lead)}</p>
        <p class="loc">${icon('map-pin', 'i sm')}${esc(t.hero.location)}</p>
        <div class="ctas">
          <a class="btn primary" href="#projects">${esc(t.hero.ctaProjects)}${icon('arrow-right', 'i sm')}</a>
          <a class="btn" href="${t.cvFile}" download>${icon('download', 'i sm')}${esc(t.hero.ctaCv)}</a>
          <a class="btn ghost" href="#contact">${esc(t.hero.ctaContact)}</a>
        </div>
        ${socials(t)}
      </div>
      <div class="hero-photo">
        <div class="photo-glow" aria-hidden="true"></div>
        <img src="/img/eduardo-kevin.webp" width="720" height="917" alt="Eduardo Kevin (oeduardokvn)" fetchpriority="high">
        <div class="photo-tag">${icon('sparkles', 'i sm')}<span>@oeduardokvn</span></div>
      </div>
    </section>

    <section class="section wrap" id="about">
      <div class="section-head reveal"><p class="kicker">${esc(t.about.kicker)}</p><h2>${esc(t.about.title)}</h2></div>
      <div class="about-grid">
        <div class="about-text reveal">${t.about.paragraphs.map((p) => `<p>${p}</p>`).join('')}</div>
        <ul class="stats reveal">${t.about.stats.map((s) => `<li><strong>${s.value}</strong><span>${esc(s.label)}</span></li>`).join('')}</ul>
      </div>
    </section>

    <section class="section wrap" id="experience">
      <div class="section-head reveal"><p class="kicker">${esc(t.experience.kicker)}</p><h2>${esc(t.experience.title)}</h2></div>
      <ol class="timeline">${experience}
      </ol>
    </section>

    <section class="section wrap" id="projects">
      <div class="section-head reveal"><p class="kicker">${esc(t.projects.kicker)}</p><h2>${esc(t.projects.title)}</h2><p class="section-intro">${esc(t.projects.intro)}</p></div>
      <div class="grid projects">${projects}
      </div>
    </section>

    <section class="section wrap" id="skills">
      <div class="section-head reveal"><p class="kicker">${esc(t.skills.kicker)}</p><h2>${esc(t.skills.title)}</h2></div>
      <div class="grid skills">${skills}
      </div>
      <div class="split">
        <div class="card reveal">
          <h3 class="with-icon">${icon('award')}${esc(t.certs.title)}</h3>
          <ul class="certs">${t.certs.items.map((c) => `<li><span class="issuer">${esc(c.issuer)}</span>${esc(c.name)}</li>`).join('')}</ul>
        </div>
        <div class="card reveal">
          <h3 class="with-icon">${icon('graduation-cap')}${esc(t.certs.eduTitle)}</h3>
          <p class="muted">${esc(t.certs.education)}</p>
          <ul class="langs">${t.certs.languages.map((l) => `<li><span>${esc(l.name)}</span><span class="muted">${esc(l.level)}</span></li>`).join('')}</ul>
        </div>
      </div>
    </section>

    <section class="section wrap" id="contact">
      <div class="contact card reveal">
        <p class="kicker">${esc(t.contact.kicker)}</p>
        <h2>${esc(t.contact.title)}</h2>
        <p class="section-intro">${esc(t.contact.text)}</p>
        <div class="ctas center">
          <a class="btn primary" href="${person.whatsapp}?text=${encodeURIComponent(t.contact.whatsappText)}" target="_blank" rel="noopener">${icon('whatsapp', 'i sm')}WhatsApp</a>
          <a class="btn" href="${person.linkedin}" target="_blank" rel="noopener">${icon('linkedin', 'i sm')}LinkedIn</a>
          <a class="btn" href="mailto:${person.email}">${icon('mail', 'i sm')}${person.email}</a>
        </div>
        ${socials(t, 'socials center')}
      </div>
    </section>
  </main>

  <footer class="footer wrap">
    <p>© ${new Date().getFullYear()} Eduardo Kevin · <span class="muted">oeduardokvn</span></p>
    <p class="muted">${esc(t.footer)}</p>
    ${langSwitch(t)}
  </footer>
  <script src="/main.js" defer></script>
</body>
</html>
`;
}

function sitemap() {
  const entries = LANGS.map((l) => {
    const alts = LANGS.map((a) => `    <xhtml:link rel="alternate" hreflang="${i18n[a].htmlLang}" href="${url(i18n[a].path)}"/>`).join('\n');
    return `  <url>\n    <loc>${url(i18n[l].path)}</loc>\n    <lastmod>${BUILD_DATE}</lastmod>\n${alts}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${url('/')}"/>\n  </url>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`;
}

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });
cpSync('public', DIST, { recursive: true });
for (const l of LANGS) {
  const t = i18n[l];
  const dir = DIST + t.path;
  mkdirSync(dir, { recursive: true });
  writeFileSync(dir + 'index.html', page(t));
}
writeFileSync(`${DIST}/sitemap.xml`, sitemap());
writeFileSync(`${DIST}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${url('/sitemap.xml')}\n`);
console.log('built', LANGS.map((l) => i18n[l].path).join(' '));
