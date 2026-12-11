'use client';

import { useEffect } from 'react';
import { boot } from '@/lib/runtime';

/** Attaches the prototype's interactions (curtain, reveals, hero video, gallery, reel, menus, form) after hydration. */
export default function SiteRuntime({ page, lang, strings }: { page: string; lang: string; strings: Record<string, string> }) {
  useEffect(() => {
    const w = window as unknown as { __vkBooted?: boolean };
    if (w.__vkBooted) return; // React StrictMode runs effects twice in dev
    w.__vkBooted = true;
    boot(page, lang, strings);
  }, [page, lang]);
  return null;
}
