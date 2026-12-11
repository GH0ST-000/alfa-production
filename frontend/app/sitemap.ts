import type { MetadataRoute } from 'next';
import { getSite } from '@/lib/api';
import { href, LANGS } from '@/lib/i18n';
import { abs, PAGE_PATH } from '@/lib/seo';

export const revalidate = 3600;

const PRIORITY = { home: 1, work: 0.9, services: 0.9, about: 0.7, contact: 0.8 } as const;

/** /sitemap.xml — every page in every language, with hreflang alternates. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sites = Object.fromEntries(await Promise.all(LANGS.map(async (l) => [l, await getSite(l)] as const)));
  const keys = (Object.keys(PAGE_PATH) as (keyof typeof PAGE_PATH)[]).filter((k) => !sites.en.seo.pages[k]?.noindex);

  return keys.flatMap((key) =>
    LANGS.map((lang) => { const site = sites[lang]; return ({
      url: abs(href(lang, PAGE_PATH[key])),
      lastModified: site.seo.pages[key]?.updated_at && site.seo.updated_at
        ? new Date(Math.max(Date.parse(site.seo.pages[key].updated_at!), Date.parse(site.seo.updated_at)))
        : new Date(),
      changeFrequency: key === 'work' ? 'weekly' : 'monthly',
      priority: PRIORITY[key],
      alternates: { languages: Object.fromEntries(LANGS.map((l) => [l, abs(href(l, PAGE_PATH[key]))])) },
      ...(key === 'home' || key === 'work'
        ? {
            images: [...site.work.photo, ...site.work.video].map((w) => abs(w.image)),
            // video sitemap: lets Google show the clips in Video results
            videos: [
              ...(key === 'home' && site.settings.hero_video
                ? [{ title: site.seo.site_name + ' — Showreel', thumbnail_loc: abs(site.settings.hero_poster), description: site.seo.pages.home.description, content_loc: abs(site.settings.hero_video) }]
                : []),
              ...site.work.video.filter((w) => w.video).map((w) => ({
                title: w.title,
                thumbnail_loc: abs(w.image),
                description: w.alt || w.title,
                content_loc: abs(w.video as string),
              })),
            ],
          }
        : key === 'services' ? { images: site.services.map((x) => abs(x.image)) } : {}),
    }); }),
  );
}
