# Frontend — Next.js 16 (App Router)

The public site: a 1:1 port of the Photo / Film Production prototype. Content comes from the
Laravel API (`../backend`), with the prototype's own content as a fallback if the API is down.

```bash
npm run dev        # http://localhost:3000  (backend must run on :8000)
npm run build && npm start
```

- `API_URL` in `.env.local` points at Laravel (default http://127.0.0.1:8000). Pages revalidate every 30 s.
- `app/globals.css` — the prototype's CSS, unchanged.
- `lib/runtime.js` — the prototype's interactions (logo curtain, reveals, hero video & sound, gallery switch,
  services reel, menus, page wipe), attached after hydration by `components/SiteRuntime.tsx`.
- `components/` — the markup, rendered on the server from API data.
- Languages: English at `/`, `/work` …; Georgian at `/ka`, `/ka/work` … (`app/[lang]`, rewrites in
  `next.config.ts`). Interface text comes from the admin's "Interface text"; `lib/i18n.ts` has the English defaults.
- The contact form posts to `/api/inquiry`, which forwards to Laravel (no CORS needed).
- `node_modules/` was copied offline (Next 16.3.5, React 19.2.8, macOS arm64). Run `npm install` once
  with network access to get a lockfile and the full tooling.

## SEO

- `lib/seo.ts` — per-page `<head>` (title, description, canonical, hreflang en/ka/x-default, Open Graph, X card,
  robots, Search Console verification) and the schema.org JSON-LD graph (Organization/ProfessionalService,
  WebSite, WebPage/AboutPage/ContactPage/CollectionPage, BreadcrumbList, OfferCatalog of services, VideoObject
  for each work video and the showreel). All texts come from the admin's SEO section.
- `app/sitemap.ts` → `/sitemap.xml` (both languages, hreflang alternates, images), `app/robots.ts` → `/robots.txt`,
  `app/manifest.ts` → `/manifest.webmanifest`. Icons and default share images are in `public/`.
- `SITE_URL` in `.env.local` must be the real public domain in production (canonical URLs and the sitemap use it).

- Fonts are self-hosted with `next/font` (`lib/fonts.ts`): Inter 400/500/600 and Noto Sans Georgian, downloaded
  from Google at build time — visitors' browsers never call Google, the fonts are preloaded and the fallback is
  size-matched (no layout shift). The CSS uses `var(--font-inter, Inter)`.
- `sitemap.xml` also lists every video (video sitemap) and image, per language.
- Local business data (address, map position, opening hours, price level) comes from Site settings → SEO & sharing.
