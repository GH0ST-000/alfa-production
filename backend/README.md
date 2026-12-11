# Backend — Laravel 13 + Filament 4

CMS and API for the Photo / Film Production site. The public site is the Next.js app in `../frontend`.

- Admin: http://127.0.0.1:8000/admin (login from `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `.env`, created by `db:seed`)
- API: `GET /api/site` (everything the site renders), `POST /api/inquiries` (contact form, 5/min per IP)

## Run

```bash
php artisan serve --port=8000
```

On a new machine: `composer setup` (creates .env, app key, SQLite DB, seeds the prototype content, storage link).

## Admin sections

| Section | What it controls |
|---|---|
| Site settings | Hero (title, subtitle, showreel video, poster, bottom lines), About, Contact & footer |
| Work | Video / Photo gallery cards (drag to reorder, publish toggle) |
| Services | Slides of the services reel |
| Social links | Footer + menu social links |
| Inquiries | Contact-form submissions (unread badge, reply by email) |
| Interface text | Fixed site text (menu, buttons, form labels…) in English and Georgian |
| SEO | Title, description, share image and noindex for each page, with a Google preview |

Multi-line fields (titles) are revealed line by line on the site: one row = one line.

## Languages

Every text field has **English / ქართული** tabs. English lives in the normal columns, other languages in a
`translations` JSON column (`App\Models\Concerns\HasTranslations`). An empty Georgian field shows the English text.
The API takes `?lang=ka`. To add a language: add it to `Translatable::LANGUAGES`, `SiteController::LOCALES`,
a column on `ui_strings`, and `LANGS` in the frontend's `lib/i18n.ts`.

## Notes

- `vendor/` was assembled offline from an existing Filament 4 / Laravel 13 install. Run `composer update` once
  with network access to install exactly what `composer.json` asks for and create `composer.lock`.
- Needs PHP 8.4 (Symfony 8 components) — Herd's PHP is fine.

## SEO

- Per page: **SEO** section (title ≤ 60, description ≤ 160, share image, noindex), per language.
- Site-wide: **Site settings → SEO & sharing** (brand name, default share images 1200×630, Search Console / Bing
  codes, X handle, studio address, map position, opening hours and price level for local search).
- This Laravel app sends `X-Robots-Tag: noindex` and its robots.txt blocks everything except `/storage/`
  (so share images and Google Images still work). Only the Next.js site is indexed.
