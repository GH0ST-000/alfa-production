import type { MetadataRoute } from 'next';
import { getSite } from '@/lib/api';

/** /manifest.webmanifest — app name and icons (home-screen bookmark, Android). */
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const site = await getSite('en');
  return {
    name: site.seo.site_name,
    short_name: site.seo.site_name.length > 12 ? 'Studio' : site.seo.site_name,
    description: site.seo.pages.home.description,
    start_url: '/',
    display: 'browser',
    background_color: '#FFFFFF',
    theme_color: '#FFFFFF',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
  };
}
