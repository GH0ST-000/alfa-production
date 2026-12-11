import type { ReactNode } from 'react';
import { Brand, LOGO_PATH } from './Logo';
import SiteRuntime from './SiteRuntime';
import type { Social } from '@/lib/api';
import { href, LANGS, t, type Lang, type UI } from '@/lib/i18n';

export type PageKey = 'index' | 'work' | 'services' | 'about' | 'contact';

const NAV: { r: PageKey; path: string; key: string }[] = [
  { r: 'index', path: '/', key: 'nav.home' },
  { r: 'work', path: '/work', key: 'nav.work' },
  { r: 'services', path: '/services', key: 'nav.services' },
  { r: 'about', path: '/about', key: 'nav.about' },
  { r: 'contact', path: '/contact', key: 'nav.contact' },
];
const PATH: Record<PageKey, string> = { index: '/', work: '/work', services: '/services', about: '/about', contact: '/contact' };
const LANG_LABEL: Record<Lang, string> = { en: 'English', ka: 'ქართული' };

/** Everything around the page content: loader, page wipe, header, burger menu, back-to-top. */
export default function Chrome({ page, lang, ui, socials, children }: { page: PageKey; lang: Lang; ui: UI; socials: Social[]; children: ReactNode }) {
  const other = (l: Lang) => href(l, PATH[page]); // same page in another language
  return (
    <>
      <div className="loader" id="loader" aria-hidden="true">
        <svg viewBox="0 0 512 512">
          <circle className="lc" cx="256" cy="256" r="228" fill="#F4F4F5" />
          <circle className="ld" cx="352" cy="144" r="17" fill="#DC4437" />
          <path className="lp" pathLength={1} d={LOGO_PATH} fill="none" stroke="#121316" strokeWidth="25" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="lt">{t(ui, 'brand.line1')} {t(ui, 'brand.line2')}</div>
      </div>

      <div className="wipe" id="wipe" aria-hidden="true">
        <svg className="wl" viewBox="0 0 512 512">
          <circle className="wr" cx="256" cy="256" r="228" />
          <g className="wc"><circle cx="256" cy="256" r="228" fill="#F4F4F5" /></g>
          <circle className="wd" cx="352" cy="144" r="17" fill="#DC4437" />
          <path className="wp" pathLength={1} d={LOGO_PATH} fill="none" stroke="#121316" strokeWidth="25" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="wlabel" id="wlabel"></div>
      </div>

      <header className="site-header" id="hdr">
        <Brand lang={lang} ui={ui} />
        <nav className="nav" id="nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.r} href={href(lang, n.path)} data-r={n.r} className={n.r === page ? 'on' : undefined}>{t(ui, n.key)}</a>
          ))}
          <span className="bar" id="navbar"></span>
        </nav>
        <button type="button" className="theme-btn" id="themeBtn" aria-pressed="false" aria-label={t(ui, 'theme.to_dark')} data-dark={t(ui, 'theme.to_dark')} data-light={t(ui, 'theme.to_light')}>
          <svg className="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" /></svg>
          <svg className="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
        </button>
        <div className="lang" id="lang">
          <button type="button" aria-haspopup="true" aria-expanded="false">
            <span id="langCur">{lang.toUpperCase()}</span>
            <i aria-hidden="true">
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
            </i>
          </button>
          <ul role="menu">
            {LANGS.map((l) => (
              <li key={l}><button type="button" data-lang={l.toUpperCase()} data-href={other(l)} role="menuitemradio" aria-checked={l === lang} aria-label={LANG_LABEL[l]}>{l.toUpperCase()}</button></li>
            ))}
          </ul>
        </div>
        <button type="button" className="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="mmenu" aria-label="Open menu">
          <span className="burger" aria-hidden="true"><i></i><i></i><i></i></span>
        </button>
      </header>

      <nav className="mmenu" id="mmenu" aria-label="Mobile">
        <div className="mtop">
          <Brand lang={lang} ui={ui} />
          <button type="button" className="close" id="menuClose" aria-label="Close menu">
            <span className="burger x" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
        </div>
        <div className="mlinks">
          {NAV.map((n, i) => (
            <a key={n.r} className="mlink" href={href(lang, n.path)} style={{ ['--i' as string]: i }} aria-current={n.r === page ? 'page' : undefined}>
              <span className="num">0{i + 1}</span>
              <span className="ln"><span>{t(ui, n.key)}</span></span>
              <span className="dot" aria-hidden="true"></span>
            </a>
          ))}
        </div>
        <div className="mbottom">
          <a className="mcta" href={href(lang, '/contact')}>{t(ui, 'menu.start_project')} <i aria-hidden="true"></i></a>
          <div className="msocial">{socials.map((s) => <a key={s.name} href={s.url}>{s.name}</a>)}</div>
          <div className="mlang" role="group" aria-label="Language">
            <span>{t(ui, 'menu.language')}</span>
            {LANGS.map((l) => (
              <button key={l} type="button" data-lang={l.toUpperCase()} data-href={other(l)} aria-pressed={l === lang} aria-label={LANG_LABEL[l]}>{l.toUpperCase()}</button>
            ))}
          </div>
        </div>
      </nav>

      <main id="main">{children}</main>

      <button type="button" className="totop" id="totop" aria-label="Back to top">
        <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" pathLength={1} id="totopRing" /></svg>
        <span aria-hidden="true">↑</span>
      </button>

      <SiteRuntime page={page} lang={lang} strings={{
        viewer: t(ui, 'viewer.label'), zoom: t(ui, 'viewer.zoom_hint'), close: t(ui, 'viewer.close'), prev: t(ui, 'viewer.prev'), next: t(ui, 'viewer.next'),
      }} />
    </>
  );
}
