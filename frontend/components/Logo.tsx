import { Fragment } from 'react';
import { href, t, type Lang, type UI } from '@/lib/i18n';

export const LOGO_PATH =
  'M 299.5 204.5 C 291.5 227.5 280.5 256.5 266.5 278.5 C 251.5 302.0 232.0 315.5 211.5 315.5 C 186.5 315.5 169.5 297.5 169.5 272.0 C 169.5 243.5 190.5 218.5 218.5 218.5 C 242.5 218.5 259.5 236.5 273.5 265.5 C 285.5 290.5 296.5 306.5 311.5 314.5';

export function Logo({ fill = '#F4F4F5', stroke = '#121316' }: { fill?: string; stroke?: string }) {
  return (
    <svg viewBox="0 0 512 512" aria-hidden="true">
      <circle cx="256" cy="256" r="228" fill={fill} />
      <circle className="rec" cx="352" cy="144" r="17" fill="#DC4437" />
      <path d={LOGO_PATH} fill="none" stroke={stroke} strokeWidth="25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Brand({ lang, ui }: { lang: Lang; ui: UI }) {
  return (
    <a className="brand" href={href(lang, '/')} aria-label={t(ui, 'nav.home')}>
      <Logo />
      <span className="desc">{t(ui, 'brand.line1')}<br />{t(ui, 'brand.line2')}</span>
    </a>
  );
}

/** Split-line reveal: one masked line per entry. */
export function Lines({ lines, start = 0 }: { lines: string[]; start?: number }) {
  return (
    <>
      {lines.map((l, i) => (
        <span className="ln" style={{ ['--i' as string]: i + start }} key={i}>
          <span>{l}</span>
        </span>
      ))}
    </>
  );
}

export function Br({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {l}
        </Fragment>
      ))}
    </>
  );
}
