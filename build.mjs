// Zero-dependency static site generator: node build.mjs  ->  dist/
import { mkdirSync, writeFileSync, cpSync, rmSync, readFileSync, existsSync } from 'node:fs';
import { i18n, LANGS, person, projectMeta, SITE_URL } from './src/content.mjs';
import { icons } from './src/icons.mjs';
import { makePage } from './src/page.mjs';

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
  <meta name="theme-color" content="#07090c">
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
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="preload" as="font" type="font/woff2" href="/fonts/bricolage.woff2" crossorigin>
  <link rel="preload" as="font" type="font/woff2" href="/fonts/geist.woff2" crossorigin>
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
  return makePage({ t, head: head(t), langSwitch, socials, icon, esc });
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
