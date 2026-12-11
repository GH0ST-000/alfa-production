import type { Metadata } from 'next';
import { getSite, type SeoKey, type Site } from './api';
import { href, LANGS, type Lang } from './i18n';

/** Public address of this site — set SITE_URL to the real domain in production. */
export const SITE_URL = (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '');

export const PAGE_PATH: Record<SeoKey, string> = { home: '/', work: '/work', services: '/services', about: '/about', contact: '/contact' };
export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', ka: 'ka_GE' };

export const abs = (path: string) => (/^https?:\/\//.test(path) ? path : SITE_URL + (path.startsWith('/') ? path : '/' + path));

function shareImage(site: Site, key: SeoKey, lang: Lang): string {
  const own = site.seo.pages[key]?.og_image;
  if (own) return own;
  const def = site.seo.og_image || '/og-default.jpg';
  return lang === 'ka' && def === '/og-default.jpg' ? '/og-default-ka.jpg' : def;
}

/** <head> for a page: title, description, canonical, hreflang, Open Graph, X card, robots, verification. */
export async function pageMetadata(lang: Lang, key: SeoKey): Promise<Metadata> {
  const site = await getSite(lang);
  const page = site.seo.pages[key];
  const path = href(lang, PAGE_PATH[key]);
  const image = shareImage(site, key, lang);
  const isDefaultImage = image.endsWith('/og-default.jpg') || image.endsWith('/og-default-ka.jpg');

  const languages: Record<string, string> = {};
  for (const l of LANGS) languages[l] = href(l, PAGE_PATH[key]);
  languages['x-default'] = href('en', PAGE_PATH[key]);

  const verification: Metadata['verification'] = {};
  if (site.seo.google_verification) verification.google = site.seo.google_verification;
  if (site.seo.bing_verification) verification.other = { 'msvalidate.01': site.seo.bing_verification };

  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: page.title },
    description: page.description,
    applicationName: site.seo.site_name,
    alternates: { canonical: path, languages },
    openGraph: {
      type: 'website',
      url: path,
      siteName: site.seo.site_name,
      title: page.title,
      description: page.description,
      locale: OG_LOCALE[lang],
      alternateLocale: LANGS.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      images: [{ url: image, alt: page.title, ...(isDefaultImage ? { width: 1200, height: 630 } : {}) }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [image],
      ...(site.seo.twitter_handle ? { site: site.seo.twitter_handle } : {}),
    },
    robots: page.noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-video-preview': -1, 'max-snippet': -1 } },
    verification,
    formatDetection: { telephone: false },
  };
}

/** schema.org graph: the studio, the website, this page, its breadcrumb, and page-specific items. */
export function jsonLd(site: Site, lang: Lang, key: SeoKey): object {
  const { seo, settings: s } = site;
  const org = SITE_URL + '/#organization';
  const website = SITE_URL + '/#website';
  const pageUrl = abs(href(lang, PAGE_PATH[key]));
  const page = seo.pages[key];
  const sameAs = site.socials.map((x) => x.url).filter((u) => /^https?:\/\//.test(u));
  const address = seo.address?.city || seo.address?.street
    ? { '@type': 'PostalAddress', streetAddress: seo.address.street, addressLocality: seo.address.city, postalCode: seo.address.postal_code, addressCountry: seo.address.country }
    : undefined;
  const DAY: Record<string, string> = { Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday' };
  const hours = (seo.opening_hours ?? []).map((h) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: h.days.map((d) => 'https://schema.org/' + (DAY[d] ?? d)),
    opens: h.opens.slice(0, 5),
    closes: h.closes.slice(0, 5),
  }));

  const graph: Record<string, unknown>[] = [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': org,
      name: seo.site_name,
      url: abs(href(lang, '/')),
      logo: { '@type': 'ImageObject', url: abs('/icon-512.png'), width: 512, height: 512 },
      image: abs(shareImage(site, 'home', lang)),
      description: seo.pages.home.description,
      slogan: s.footer_tagline,
      email: s.contact_email,
      telephone: s.contact_phone,
      ...(address ? { address } : {}),
      ...(seo.geo ? { geo: { '@type': 'GeoCoordinates', latitude: seo.geo.lat, longitude: seo.geo.lng }, hasMap: `https://www.google.com/maps?q=${seo.geo.lat},${seo.geo.lng}` } : {}),
      ...(hours.length ? { openingHoursSpecification: hours } : {}),
      ...(seo.price_range ? { priceRange: seo.price_range } : {}),
      ...(seo.address?.country ? { areaServed: seo.address.country } : {}),
      ...(sameAs.length ? { sameAs } : {}),
      knowsLanguage: ['en', 'ka'],
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: s.contact_email, telephone: s.contact_phone, availableLanguage: ['English', 'Georgian'] },
    },
    {
      '@type': 'WebSite',
      '@id': website,
      url: abs('/'),
      name: seo.site_name,
      inLanguage: LANGS,
      publisher: { '@id': org },
    },
    {
      '@type': key === 'contact' ? 'ContactPage' : key === 'about' ? 'AboutPage' : key === 'work' ? 'CollectionPage' : 'WebPage',
      '@id': pageUrl + '#webpage',
      url: pageUrl,
      name: page.title,
      description: page.description,
      inLanguage: lang,
      isPartOf: { '@id': website },
      about: { '@id': org },
      primaryImageOfPage: { '@type': 'ImageObject', url: abs(shareImage(site, key, lang)) },
      ...(page.updated_at ? { dateModified: page.updated_at } : {}),
      ...(key !== 'home' ? { breadcrumb: { '@id': pageUrl + '#breadcrumb' } } : {}),
    },
  ];

  if (key !== 'home') {
    const label = { work: 'nav.work', services: 'nav.services', about: 'nav.about', contact: 'nav.contact' }[key];
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': pageUrl + '#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: site.ui['nav.home'], item: abs(href(lang, '/')) },
        { '@type': 'ListItem', position: 2, name: site.ui[label], item: pageUrl },
      ],
    });
  }

  // Services: what the studio offers
  if (key === 'home' || key === 'services') {
    graph.push({
      '@type': 'OfferCatalog',
      '@id': abs(href(lang, '/services')) + '#services',
      name: site.ui['nav.services'],
      itemListElement: site.services.map((x, i) => ({
        '@type': 'Offer',
        position: i + 1,
        itemOffered: {
          '@type': 'Service',
          name: x.title.join(' ').replace(/-\s/g, '-'),
          description: [x.caption_text, x.description.join(' ')].filter(Boolean).join(' '),
          image: abs(x.image),
          provider: { '@id': org },
        },
      })),
    });
  }

  // Work: videos (eligible for video results) and photos
  if (key === 'home' || key === 'work') {
    const videos = site.work.video.filter((w) => w.video);
    const date = (w: { updated_at?: string }) => w.updated_at || seo.updated_at || undefined;
    graph.push({
      '@type': 'ItemList',
      '@id': abs(href(lang, '/work')) + '#work',
      name: site.ui['home.work_title'],
      itemListElement: [
        ...videos.map((w, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'VideoObject',
            name: w.title,
            description: w.alt || w.title,
            thumbnailUrl: [abs(w.image)],
            contentUrl: abs(w.video as string),
            ...(date(w) ? { uploadDate: date(w) } : {}),
            creator: { '@id': org },
          },
        })),
        ...site.work.photo.map((w, i) => ({
          '@type': 'ListItem',
          position: videos.length + i + 1,
          item: { '@type': 'ImageObject', name: w.title, caption: w.alt || w.title, contentUrl: abs(w.image), creator: { '@id': org } },
        })),
      ],
    });
  }

  // Home: the showreel
  if (key === 'home' && s.hero_video) {
    graph.push({
      '@type': 'VideoObject',
      '@id': pageUrl + '#showreel',
      name: seo.site_name + ' — Showreel',
      description: page.description,
      thumbnailUrl: [abs(s.hero_poster)],
      contentUrl: abs(s.hero_video),
      ...(seo.updated_at ? { uploadDate: seo.updated_at } : {}),
      creator: { '@id': org },
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

/** Escape for a <script type="application/ld+json"> block. */
export const ldScript = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');
