import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Photo / Film Production',
  description: 'Independent photography & film studio. Stories in motion.',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

// Runs before first paint (same as the prototype): decides whether the logo curtain
// covers the page (first visit / arriving from another page) or not.
const PREPAINT = `try{var d=document.documentElement;if(sessionStorage.getItem('vk-wipe')==='1')d.className+=' arriving';if(sessionStorage.getItem('vk-seen')==='1')d.className+=' seen';if(sessionStorage.getItem('vk-seen')!=='1'&&sessionStorage.getItem('vk-wipe')!=='1')d.className+=' firstload';}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREPAINT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Bricolage+Grotesque:opsz,wght@12..96,400..600&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
