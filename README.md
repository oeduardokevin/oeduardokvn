# oeduardokvn — Eduardo Kevin's portfolio

Personal website and online CV of **Eduardo Kevin (oeduardokvn)**, CRM Solutions Developer focused on AI and automation.

**Live:** https://oeduardokvn.vercel.app · available in English, Portuguese (`/pt/`) and Spanish (`/es/`).

## How it works

- `src/content.mjs`: all content in three languages (single source of truth for the site and the CVs)
- `build.mjs`: zero-dependency static generator → `dist/` (HTML per language, `sitemap.xml`, `robots.txt`, JSON-LD `Person` schema, `hreflang`)
- `scripts/render.mjs`: renders the CV PDFs and the Open Graph image with headless Chrome (`puppeteer-core`)
- `public/`: styles, script, self-hosted fonts, images and CVs

```bash
node build.mjs          # build the site into dist/
npx serve dist          # preview locally
```

Deployed on Vercel. Every push to `main` publishes a new version.

---

© Eduardo Kevin · [LinkedIn](https://www.linkedin.com/in/eduardo-kevin/) · [GitHub](https://github.com/oeduardokevin) · [Instagram](https://www.instagram.com/oeduardokvn/)
