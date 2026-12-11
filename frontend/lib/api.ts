// Content comes from the Laravel API (GET /api/site). If the API is unreachable,
// the site falls back to the prototype's original content so it always renders.

import { UI_EN, type Lang, type UI } from './i18n';

export type WorkItem = { title: string; type: 'video' | 'photo'; orientation?: 'landscape' | 'vertical'; image: string; video: string | null; alt: string; updated_at?: string };
export type Service = { title: string[]; description: string[]; caption_title: string; caption_text: string; image: string; alt: string };
export type Social = { name: string; url: string };
export type Settings = {
  hero_title: string[];
  hero_subtitle: string[];
  hero_video: string | null;
  hero_poster: string;
  hero_foot_left: string;
  hero_foot_right: string;
  about_image: string;
  about_title: string[];
  about_text: string;
  about_close: string[];
  contact_title: string[];
  contact_intro: string[];
  footer_tagline: string;
  contact_email: string;
  contact_phone: string;
};
export type SeoPage = { title: string; description: string; og_image: string | null; noindex: boolean; updated_at?: string };
export type SeoKey = 'home' | 'work' | 'services' | 'about' | 'contact';
export type Seo = {
  site_name: string;
  og_image: string | null;
  twitter_handle: string | null;
  google_verification: string | null;
  bing_verification: string | null;
  address: { street?: string; city?: string; postal_code?: string; country?: string };
  geo?: { lat: number; lng: number } | null;
  opening_hours?: { days: string[]; opens: string; closes: string }[];
  price_range?: string | null;
  pages: Record<SeoKey, SeoPage>;
  updated_at?: string;
};
export type Site = { lang: Lang; ui: UI; seo: Seo; settings: Settings; socials: Social[]; work: { video: WorkItem[]; photo: WorkItem[] }; services: Service[] };

export const FALLBACK: Site = {
  lang: 'en',
  ui: UI_EN,
  seo: {
    site_name: 'Photo / Film Production',
    og_image: '/og-default.jpg',
    twitter_handle: null,
    google_verification: null,
    bing_verification: null,
    address: { city: 'Tbilisi', country: 'GE' },
    pages: {
      home: { title: 'Photo / Film Production — Independent Photo & Film Studio', description: 'Independent photo & film studio: campaign films, commercial and portrait photography, editing and colour grading — from the first idea to the final frame.', og_image: null, noindex: false },
      work: { title: 'Selected Work — Photography & Film', description: 'Campaign films, movement studies, portraits, architecture and still life — a selection of recent photography and film projects from the studio.', og_image: null, noindex: false },
      services: { title: 'Services — Photo, Film, Commercial & Post-production', description: 'Photo production, film production, commercial campaigns and post-production (editing and colour grading). Four disciplines, one shared vision.', og_image: null, noindex: false },
      about: { title: 'About the Studio — Photo / Film Production', description: 'An independent creative studio working across photography and film, bringing a thoughtful eye and a hands-on approach to every story we tell.', og_image: null, noindex: false },
      contact: { title: 'Contact — Start a Project with Photo / Film Production', description: 'Tell us what you’re imagining. Send an inquiry for a photo shoot, campaign film or post-production project and we’ll get back to you soon.', og_image: null, noindex: false },
    },
  },
  settings: {
    hero_title: ['Stories', 'in motion.'],
    hero_subtitle: ['Photography & film.', 'Made to move you.'],
    hero_video: null, // upload a showreel in the admin (Site settings → Hero)
    hero_poster: '/img/hero-new-poster.jpg',
    hero_foot_left: 'INDEPENDENT PHOTOGRAPHY & FILM',
    hero_foot_right: 'A DIFFERENT WAY OF SEEING',
    about_image: '/img/bts.jpg',
    about_title: ['Curious minds.', 'A shared vision.'],
    about_text: 'We’re an independent creative studio working across photography and film. We bring a thoughtful eye and a hands-on approach to every story we tell.',
    about_close: ['From a small spark to the big picture,', 'we make things worth looking at.'],
    contact_title: ['Something', 'in mind?'],
    contact_intro: ['Tell us what you’re imagining.', 'Let’s make it happen.'],
    footer_tagline: 'A different way of seeing.',
    contact_email: 'hello@yourstudio.com',
    contact_phone: '+995 500 00 00 00',
  },
  socials: [
    { name: 'Instagram', url: '/contact' },
    { name: 'YouTube', url: '/contact' },
    { name: 'LinkedIn', url: '/contact' },
  ],
  work: {
    video: [
      { title: 'Campaign film', type: 'video', orientation: 'landscape', video: '/img/work-campaign.mp4', image: '/img/work-campaign.jpg', alt: 'Slow push-in on a figure standing on a sea cliff at sunset' },
      { title: 'Movement study', type: 'video', orientation: 'vertical', video: '/img/work-movement.mp4', image: '/img/work-movement.jpg', alt: 'Camera drifting across a portrait of a woman in a blue dress' },
      { title: 'After hours', type: 'video', orientation: 'landscape', video: '/img/work-afterhours.mp4', image: '/img/work-afterhours.jpg', alt: 'Dusky, cool-toned drift over coastal cliffs' },
      { title: 'Product spot', type: 'video', orientation: 'landscape', video: '/img/work-product.mp4', image: '/img/work-product.jpg', alt: 'Gentle push-in on orange glass and a chrome sphere' },
      { title: 'On set', type: 'video', orientation: 'landscape', video: '/img/work-bts.mp4', image: '/img/work-bts.jpg', alt: 'Camera drifting over a film crew at work in a studio' },
      { title: 'Concrete lines', type: 'video', orientation: 'vertical', video: '/img/work-arch.mp4', image: '/img/work-arch.jpg', alt: 'Slow drift across curved concrete architecture under a blue sky' },
    ],
    photo: [
      { title: 'Spaces & places', type: 'photo', video: null, image: '/img/arch.jpg', alt: 'Curved concrete architecture under a deep blue sky' },
      { title: 'Portrait study', type: 'photo', video: null, image: '/img/portrait.jpg', alt: 'Portrait of a woman in a blue dress' },
      { title: 'Still life', type: 'photo', video: null, image: '/img/glass.jpg', alt: 'Orange glass and a chrome sphere on peach satin' },
      { title: 'Golden hour', type: 'photo', video: null, image: '/img/cliff.jpg', alt: 'Cliffs above the sea at sunset' },
      { title: 'On set', type: 'photo', video: null, image: '/img/bts.jpg', alt: 'Film crew preparing a shot in a sunlit studio' },
      { title: 'In the edit', type: 'photo', video: null, image: '/img/edit.jpg', alt: 'Editor grading footage at a workstation' },
    ],
  },
  services: [
    { title: ['Photo', 'production'], description: ['Still images.', 'Lasting impressions.'], image: '/img/portrait-tall.jpg', alt: 'Fashion portrait in a blue dress', caption_title: 'Every frame, considered.', caption_text: 'Photography from first idea to final image.' },
    { title: ['Post-', 'production'], description: ['The final cut.', 'The right feeling.'], image: '/img/edit.jpg', alt: 'Editor color grading footage at a workstation', caption_title: 'Cut. Color. Finish.', caption_text: 'Editing and color that bring every story together.' },
    { title: ['Commercial', 'production'], description: ['Your brand.', 'A new perspective.'], image: '/img/glass.jpg', alt: 'Product still life with orange glass and chrome sphere', caption_title: 'Made to make an impact.', caption_text: 'Campaigns and product films with a distinct point of view.' },
    { title: ['Film', 'production'], description: ['Real stories.', 'Moving pictures.'], image: '/img/cliff.jpg', alt: 'Cliffs above the ocean at sunset', caption_title: 'Stories in motion.', caption_text: 'From the first idea to the final frame.' },
  ],
};

const API = (process.env.API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

export async function getSite(lang: Lang = 'en'): Promise<Site> {
  try {
    const res = await fetch(API + '/api/site?lang=' + lang, { next: { revalidate: 30 }, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = (await res.json()) as Site;
    return {
      lang,
      ui: { ...UI_EN, ...(pickDefined(data.ui) as UI) },
      seo: { ...FALLBACK.seo, ...pickDefined(data.seo), pages: { ...FALLBACK.seo.pages, ...(data.seo?.pages ?? {}) } },
      settings: { ...FALLBACK.settings, ...pickDefined(data.settings), hero_video: data.settings?.hero_video ?? null },
      socials: data.socials?.length ? data.socials : FALLBACK.socials,
      work: { video: data.work?.video ?? [], photo: data.work?.photo ?? [] },
      services: data.services ?? [],
    };
  } catch (e) {
    console.warn('[site] API unreachable, using built-in content:', (e as Error).message);
    return { ...FALLBACK, lang };
  }
}

function pickDefined<T extends object>(o: T | undefined): Partial<T> {
  const out: Partial<T> = {};
  if (!o) return out;
  for (const [k, v] of Object.entries(o)) {
    if (v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0)) continue;
    (out as Record<string, unknown>)[k] = v;
  }
  return out;
}

export const pad2 = (n: number) => String(n).padStart(2, '0');
