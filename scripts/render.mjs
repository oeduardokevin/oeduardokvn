// Renders the CV PDFs and the Open Graph image into public/.
// Needs puppeteer-core + a local Chrome:  node scripts/render.mjs
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { i18n, LANGS, person, projectMeta, SITE_URL } from '../src/content.mjs';

const require = createRequire(process.env.PUPPETEER_FROM || import.meta.url);
const puppeteer = require('puppeteer-core');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const font = (f) => 'data:font/woff2;base64,' + readFileSync('public/fonts/' + f).toString('base64');
const fontsCss = `@font-face{font-family:Inter;src:url(${font('geist.woff2')}) format('woff2');font-weight:100 900}
@font-face{font-family:Display;src:url(${font('bricolage.woff2')}) format('woff2');font-weight:200 800}
@font-face{font-family:Mono;src:url(${font('jetbrains-mono-500.woff2')}) format('woff2');font-weight:500}`;

function cvHtml(t) {
  const site = SITE_URL.replace('https://', '') + (t.path === '/' ? '' : t.path.replace(/\/$/, ''));
  return `<!doctype html><html lang="${t.htmlLang}"><head><meta charset="utf-8"><style>
${fontsCss}
@page{size:A4;margin:16mm 17mm 14mm}
*{box-sizing:border-box}body{margin:0;font-family:Inter,sans-serif;color:#1f2937;font-size:10pt;line-height:1.45}
h1{font-family:Display,Inter;font-size:27pt;letter-spacing:-.03em;margin:0;color:#0f172a}
.role{font-size:12pt;font-weight:600;color:#0f766e;margin-top:2px}
.meta{margin-top:8px;color:#475569;font-size:9pt;line-height:1.6}
.meta a{color:#475569;text-decoration:none}
h2{font-size:9.5pt;text-transform:uppercase;letter-spacing:.1em;color:#0f172a;margin:16px 0 7px;padding-bottom:4px;border-bottom:1px solid #cbd5e1}
.job{margin-top:8px;break-inside:avoid}.job-h{display:flex;justify-content:space-between;gap:10px;font-weight:650;color:#0f172a}
.job-h span{font-weight:500;color:#64748b;font-family:Mono,monospace;font-size:8.5pt;white-space:nowrap}
.job-r{color:#334155;font-style:italic;font-size:9.5pt}
ul{margin:3px 0 0;padding-left:15px}li{margin:1px 0}
.proj{display:grid;grid-template-columns:1fr 1fr;gap:4px 18px}.proj div{break-inside:avoid}
.proj b{color:#0f172a}.proj small{color:#64748b;font-family:Mono,monospace;font-size:7.5pt}
p{margin:0}.top{display:flex;justify-content:space-between;align-items:flex-start;gap:20px}
.handle{font-family:Mono,monospace;font-size:9pt;color:#0f766e;border:1px solid #99f6e4;border-radius:6px;padding:3px 8px;white-space:nowrap}
</style></head><body>
<div class="top"><div><h1>EDUARDO KEVIN</h1><div class="role">${esc(t.hero.role.replace(' · ', ' | '))}</div></div><div class="handle">@oeduardokvn</div></div>
<div class="meta">${esc(t.hero.location)}<br>
<a href="mailto:${person.email}">${person.email}</a> · <a href="${person.whatsapp}">${person.phoneDisplay}</a><br>
<a href="${person.linkedin}">linkedin.com/in/eduardo-kevin</a> · <a href="${person.github}">github.com/oeduardokevin</a> · <a href="${SITE_URL + t.path}">${site}</a> · <a href="${person.festcore}">festcore.com.br</a></div>
<h2>${esc(t.cv.summary)}</h2><p>${t.about.paragraphs.map((p) => p.replace(/<\/?strong>/g, '')).join(' ')}</p>
<h2>${esc(t.cv.experience)}</h2>
${t.experience.items.map((e) => `<div class="job"><div class="job-h">${esc(e.org)}${e.period ? `<span>${esc(e.period)}</span>` : ''}</div><div class="job-r">${esc(e.role)}</div><ul>${e.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></div>`).join('')}
<h2>${esc(t.cv.projects)}</h2>
<div class="proj">${projectMeta.map((p) => `<div><b>${esc(p.name)}</b> <small>${p.repo.replace('https://', '')}</small><br>${esc(t.projects.items[p.id])}</div>`).join('')}</div>
<h2>${esc(t.cv.skills)}</h2><p>${t.skills.groups.map((g) => `<b>${esc(g.name)}:</b> ${g.items.map(esc).join(', ')}`).join('<br>')}</p>
<h2>${esc(t.cv.certs)}</h2><p>${t.certs.items.map((c) => `<b>${c.issuer}:</b> ${esc(c.name)}`).join('<br>')}</p>
<h2>${esc(t.cv.edu)}</h2><p>${esc(t.certs.education)}. ${t.certs.languages.map((l) => `${esc(l.name)}: ${esc(l.level)}`).join(' · ')}</p>
</body></html>`;
}

function ogHtml() {
  const photo = 'data:image/webp;base64,' + readFileSync('public/img/eduardo-kevin.webp').toString('base64');
  const t = i18n.en;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${fontsCss}
body{margin:0;width:1200px;height:630px;overflow:hidden;font-family:Inter;color:#f4f4f5;background:#09090b;
background-image:radial-gradient(700px 420px at 85% 30%,rgba(45,212,191,.22),transparent 65%),radial-gradient(600px 400px at 0% 0%,rgba(129,140,248,.14),transparent 60%);position:relative}
.txt{position:absolute;left:80px;top:150px;width:640px}
.k{font-family:Mono;color:#2dd4bf;font-size:24px}
h1{font-family:Display;font-size:92px;font-weight:800;letter-spacing:-.045em;margin:14px 0 0;line-height:.95}
.r{font-family:Mono;font-size:24px;margin-top:22px;color:#e4e4e7}
.u{margin-top:40px;font-family:Mono;font-size:22px;color:#a1a1aa}
img{position:absolute;right:40px;bottom:0;height:560px}
.bar{position:absolute;left:0;right:0;bottom:0;height:6px;background:linear-gradient(90deg,#2dd4bf,#818cf8)}
</style></head><body><div class="txt"><div class="k">@oeduardokvn</div><h1>Eduardo Kevin</h1><div class="r">${esc(t.hero.role)}</div><div class="u">${SITE_URL.replace('https://', '')}</div></div><img src="${photo}"><div class="bar"></div></body></html>`;
}

const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const page = await browser.newPage();
mkdirSync('public/cv', { recursive: true });
for (const l of LANGS) {
  const t = i18n[l];
  await page.setContent(cvHtml(t), { waitUntil: 'load' });
  await page.evaluateHandle('document.fonts.ready');
  await page.pdf({ path: 'public' + t.cvFile, format: 'A4', printBackground: true, preferCSSPageSize: true });
  console.log('pdf', t.cvFile);
}
await page.setViewport({ width: 1200, height: 630 });
await page.setContent(ogHtml(), { waitUntil: 'load' });
await page.evaluateHandle('document.fonts.ready');
await page.screenshot({ path: 'public/img/og.png' });
console.log('og image');
await browser.close();
