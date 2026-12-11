import type { NextConfig } from 'next';

const PAGES = '(work|services|about|contact)';

const nextConfig: NextConfig = {
  // the runtime script expects one boot per page load
  reactStrictMode: false,

  // Long-lived caching for the bundled media and icons (faster repeat visits).
  async headers() {
    const cache = [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }];
    return [
      { source: '/img/:path*', headers: cache },
      { source: '/:file(icon\\.svg|icon-192\\.png|icon-512\\.png|apple-touch-icon\\.png|og-default\\.jpg|og-default-ka\\.jpg)', headers: cache },
    ];
  },

  // Pages live under app/[lang]. English is served without a prefix (/work),
  // Georgian under /ka (/ka/work).
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/en' },
        { source: `/:page${PAGES}`, destination: '/en/:page' },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
