// Interface text. The admin's "Interface text" section overrides these per language;
// these English defaults are used when the API is unreachable.

export const LANGS = ['en', 'ka'] as const;
export type Lang = (typeof LANGS)[number];
export const isLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v);

/** '/work' -> '/ka/work' for Georgian; English stays unprefixed. */
export function href(lang: Lang, path: string): string {
  if (lang === 'en') return path;
  return '/' + lang + (path === '/' ? '' : path);
}

export type UI = Record<string, string>;

export const UI_EN: UI = {
  "theme.to_light": "Switch to light mode",
  "theme.to_dark": "Switch to dark mode",
  "viewer.next": "Next",
  "viewer.prev": "Previous",
  "viewer.close": "Close",
  "viewer.zoom_hint": "Click to zoom",
  "viewer.label": "Media viewer",
  "gallery.open": "Open",
  "about.image_alt": "Behind the scenes on set: a camera operator and crew shooting a studio scene",
  "brand.line1": "PHOTO / FILM",
  "brand.line2": "PRODUCTION",
  "nav.home": "Home",
  "nav.work": "Work",
  "nav.services": "Services",
  "nav.about": "About",
  "nav.contact": "Contact",
  "menu.start_project": "Start a project",
  "menu.language": "Language",
  "hero.sound_on": "Sound on",
  "hero.sound_off": "Sound off",
  "home.work_title": "Selected work.",
  "home.view_all": "View all work",
  "home.services_title": "Good ideas.\nPowerful images.",
  "home.services_lede": "From the first idea to the final frame.",
  "home.all_services": "All services",
  "home.contact_page": "Contact page",
  "home.open_collab": "Open to new collaborations",
  "home.about_caption": "Photography & film / a different way of seeing",
  "home.about_link": "About the studio",
  "gallery.video": "Video",
  "gallery.photo": "Photo",
  "gallery.video_projects": "Video projects",
  "gallery.photo_projects": "Photo projects",
  "gallery.tagline": "Made to move you.",
  "work.lede": "Photography & film.\nA different way of seeing.",
  "services.what_we_do": "What we do",
  "services.page_lede": "From the first idea to the final frame.\nFour disciplines. One shared vision.",
  "about.caption": "Behind the frame / an independent point of view",
  "discip.idea": "IDEA",
  "discip.image": "IMAGE",
  "discip.impact": "IMPACT",
  "form.name_label": "Your name",
  "form.name_ph": "Your name",
  "form.email_label": "Email address",
  "form.email_ph": "Your email address",
  "form.note_label": "Project note (optional)",
  "form.note_ph": "A little about your project",
  "form.send": "Send an inquiry",
  "form.invalid": "Please add your name and a valid email.",
  "form.sending": "Sending…",
  "form.thanks": "Thanks, {name}. We’ll be in touch soon.",
  "form.error": "Could not send right now. Please try again in a moment.",
  "footer.contact": "Contact",
  "footer.social": "Social",
  "footer.rights": "Photography & Film. All rights reserved."
};

/** Text for a key; '\n' marks a line break. */
export const t = (ui: UI, key: string): string => ui[key] ?? UI_EN[key] ?? key;
export const tl = (ui: UI, key: string): string[] => t(ui, key).split('\n');
