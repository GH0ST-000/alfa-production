import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { georgian, inter } from '@/lib/fonts';
import { isLang, LANGS } from '@/lib/i18n';
import './globals.css';

// Per-page titles, descriptions, canonical/hreflang and Open Graph come from each page's generateMetadata.
export const metadata: Metadata = {
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
  },
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#FFFFFF' };

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

// Runs before first paint (same as the prototype): applies the saved dark theme and decides whether
// the logo curtain covers the page (first visit / arriving from another page) or not.
const PREPAINT = `try{if(localStorage.getItem('vk-theme')==='dark')document.documentElement.setAttribute('data-theme','dark');}catch(e){}try{var d=document.documentElement;if(sessionStorage.getItem('vk-wipe')==='1')d.className+=' arriving';if(sessionStorage.getItem('vk-seen')==='1')d.className+=' seen';if(sessionStorage.getItem('vk-seen')!=='1'&&sessionStorage.getItem('vk-wipe')!=='1')d.className+=' firstload';}catch(e){}`;

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREPAINT }} />
        {/* without JavaScript the logo curtain would cover the page forever */}
        <noscript><style>{'.wipe,.loader,.totop{display:none!important}.page{display:block!important}.ln>span,.fade,.gset .card,.bento .card{transform:none!important;opacity:1!important;clip-path:none!important}.grow{transform:none!important}.clip{clip-path:none!important}.clip>.zoom{transform:none!important}'}</style></noscript>
      </head>
      <body className={`${inter.variable} ${georgian.variable}`} suppressHydrationWarning>{children}</body>
    </html>
  );
}
