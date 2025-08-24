## Added files (polish pack)
- `pages/404.tsx` — custom 404 with CTA home/contact.
- `public/robots.txt` — allows crawling; references a future sitemap.
- `public/site.webmanifest`, `public/favicon.svg`, `public/apple-touch-icon.png` — PWA & icons.
- `components/Analytics.tsx` + updated `pages/_app.tsx` — Plausible analytics and default SEO tags.
- `next.config.js` — security headers (CSP omitted; add later if needed).

**Note:** If you already customized `_app.tsx` or `next.config.js`, merge rather than overwrite.
