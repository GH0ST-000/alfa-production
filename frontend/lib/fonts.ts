import { Inter, Noto_Sans_Georgian } from 'next/font/google';

// Self-hosted by Next (downloaded at build time): no request to Google from the visitor's browser,
// preloaded, and with a size-matched fallback so text doesn't jump when the font arrives.
// Same weights the design asked Google for: Inter 400/500/600 (default optical size).
export const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-inter',
});

// Georgian letters (Inter has none). Only downloaded when Georgian text is on the page (unicode-range).
export const georgian = Noto_Sans_Georgian({
  subsets: ['georgian'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-georgian',
  preload: false,
});
