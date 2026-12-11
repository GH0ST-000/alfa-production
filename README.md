# Photo / Film Production — Laravel + Filament + Next.js

```
backend/   Laravel 13 + Filament 4 — admin (/admin) and API (/api/site?lang=en|ka, /api/inquiries)
frontend/  Next.js 16 — the public site, a 1:1 port of the prototype (English at /, Georgian at /ka)
```

## Run (two terminals)

```bash
cd backend  && php artisan serve --port=8000     # admin: http://127.0.0.1:8000/admin
cd frontend && npm run dev                       # site:  http://localhost:3000  (Georgian: /ka)
```

After pulling changes that add migrations: `cd backend && php artisan migrate`.
Admin login: `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `backend/.env`.

## Translations

- Every text field in the admin has **English / ქართული** tabs. An empty Georgian field shows the English text.
- **Interface text** holds the fixed site text: menu, buttons, form labels and messages, footer.

## SEO

- **SEO** (admin): title, description, share image and noindex for every page, in both languages, with a Google preview.
- **Site settings → SEO & sharing**: brand name, default share images, Search Console / Bing codes, address.
- The site outputs canonical + hreflang, Open Graph / X cards, `sitemap.xml`, `robots.txt`, a web manifest and
  schema.org structured data (studio, website, pages, breadcrumbs, services, videos).

## Before launch (SEO checklist)

1. Real domain: `SITE_URL` in `frontend/.env.local` and `backend/.env`; `APP_URL` in `backend/.env` to the public
   address of the Laravel app (images and videos are served from it). Use HTTPS.
2. Admin → Site settings → SEO & sharing: real **brand name** (EN + KA), studio **address** (or clear it), X handle.
3. Admin → Social links: real profile URLs (they become `sameAs` links that tie the studio to its profiles in Google).
4. Admin → Site settings: real email and phone.
5. Google Search Console: verify (paste the code in SEO & sharing), then submit `https://<domain>/sitemap.xml`.
   Do the same in Bing Webmaster Tools.
6. Google Business Profile for the studio, with the same name, address, phone and website (local search).
7. Check a page in https://search.google.com/test/rich-results and a share preview in
   https://developers.facebook.com/tools/debug/ .

## One-time, when you have network access

```bash
cd backend  && composer update     # vendor/ was assembled offline; this cleans it up and writes composer.lock
cd frontend && npm install         # node_modules/ was copied offline; this writes package-lock.json
```
# alfa-production
