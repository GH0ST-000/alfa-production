import type { Service, Settings, Social, WorkItem } from '@/lib/api';
import { pad2 } from '@/lib/api';
import { Br, Lines, Logo } from './Logo';
import { href, t, type Lang, type UI } from '@/lib/i18n';

const v = (name: string, value: string | number) => ({ [name]: value }) as React.CSSProperties;

/* ------------------------------------------------------------------ hero */
export function Hero({ s, ui }: { s: Settings; ui: UI }) {
  return (
    <section className="hero" aria-label="Intro">
      <div className="hero-frame" id="heroFrame" style={{ backgroundImage: `url(${s.hero_poster})` }}>
        {s.hero_video && (
          <video className="hero-video" id="heroVideo" src={s.hero_video} poster={s.hero_poster} autoPlay muted loop playsInline preload="auto" aria-label="Showreel"></video>
        )}
        <div className="hero-shade"></div>
        <div className="hero-in" data-reveal>
          <h1 className="h1 hero-title"><Lines lines={s.hero_title} /></h1>
          <div className="hero-row">
            <p className="hero-desc fade" style={v('--d', '650ms')}><Br lines={s.hero_subtitle} /></p>
            <div className="hero-ctrl fade" style={v('--d', '600ms')}>
              <button type="button" className="hero-sound muted" id="heroSound" aria-label={t(ui, 'hero.sound_on')} aria-pressed="false" data-on={t(ui, 'hero.sound_on')} data-off={t(ui, 'hero.sound_off')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 9.5h3.5L12 5v14l-4.5-4.5H4z" fill="currentColor" stroke="none" />
                  <path className="on" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
                  <path className="off" d="M16 9.5l5 5M21 9.5l-5 5" />
                </svg>
                <span className="lbl">{t(ui, 'hero.sound_on')}</span>
              </button>
              <button type="button" className="hero-play" id="heroPlay" aria-label="Pause video">
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <rect className="pa" x="2" y="1" width="3.5" height="12" fill="currentColor" />
                  <rect className="pa" x="8.5" y="1" width="3.5" height="12" fill="currentColor" />
                  <path className="pl" d="M3 1l10 6-10 6z" fill="currentColor" />
                </svg>
              </button>
            </div>
          </div>
          <div className="hero-base grow" style={v('--d', '300ms')}><i id="heroProg"></i></div>
          <div className="hero-foot fade" style={v('--d', '700ms')}><span>{s.hero_foot_left}</span><span>{s.hero_foot_right}</span></div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ work gallery (video / photo switch) */
const VIDEO_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><rect x="2.5" y="6" width="13" height="12" rx="2.5" /><path d="M15.5 10.5 21 7.5v9l-5.5-3z" /></svg>
);
const PHOTO_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8.5A2 2 0 0 1 5 6.5h2.2l1.4-2h6.8l1.4 2H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><circle cx="12" cy="13" r="4.1" />
    <g className="iris" strokeWidth="1.1"><path d="M13.70 13.00L12.85 14.47L11.15 14.47L10.30 13.00L11.15 11.53L12.85 11.53Z" /><path d="M13.70 13.00L12.96 16.57 M12.85 14.47L9.38 15.62 M11.15 14.47L8.43 12.04 M10.30 13.00L11.04 9.43 M11.15 11.53L14.62 10.38 M12.85 11.53L15.57 13.96" /></g>
  </svg>
);

/** One work card: a looping video (REC + timecode) or a photo. Opens in the lightbox. */
function Card({ w, i, ui }: { w: WorkItem; i: number; ui: UI }) {
  const vertical = w.type === 'video' && w.orientation === 'vertical';
  return (
    <a className={'card' + (vertical ? ' is-v' : '')} href={w.video || w.image} style={{ ['--i' as string]: i, ['--ar' as string]: vertical ? '0.5625' : '1.7778' }}
      data-open={w.video ? 'video' : 'photo'} data-title={w.title} data-n={i + 1} aria-label={t(ui, 'gallery.open') + ' ' + w.title}>
      <div className="media">
        {w.video ? (
          <>
            <video src={w.video} poster={w.image} muted loop playsInline autoPlay preload="metadata" aria-label={w.alt} data-loop></video>
            <span className="live" aria-hidden="true"><i></i>REC</span>
            <span className="tc" aria-hidden="true">00:00:00:00</span>
          </>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={w.image} alt={w.alt} loading="lazy" />
        )}
      </div>
      <div className="meta"><h3>{w.title}</h3><span className="num">{pad2(i + 1)}</span></div>
    </a>
  );
}

function Switch({ work, ui }: { work: { video: WorkItem[]; photo: WorkItem[] }; ui: UI }) {
  const video = t(ui, 'gallery.video'), photo = t(ui, 'gallery.photo');
  return (
    <div className="switch" data-mode="video" role="group" aria-label="Show">
      <span className="knob"></span>
      <button type="button" aria-pressed="true" data-m="video" aria-label={video} title={video}>{VIDEO_ICON}<sup>{pad2(work.video.length)}</sup></button>
      <button type="button" aria-pressed="false" data-m="photo" aria-label={photo} title={photo}>{PHOTO_ICON}<sup>{pad2(work.photo.length)}</sup></button>
    </div>
  );
}

const rows = <T,>(list: T[], n: number): T[][] => Array.from({ length: Math.ceil(list.length / n) }, (_, r) => list.slice(r * n, r * n + n));

/** Home: hover slider (swipe carousel on phones). Work page (grid): bento grids. */
export function Gallery({ work, lang, ui, grid }: { work: { video: WorkItem[]; photo: WorkItem[] }; lang: Lang; ui: UI; grid?: boolean }) {
  void lang;
  if (grid) {
    return (
      <div className="gallery" data-gallery="grid" data-reveal>
        <Switch work={work} ui={ui} />
        <div className="bwrap">
          <div className="bento live" data-set="video">
            {rows(work.video, 3).map((row, r) => (
              <div className="brow" key={r}>{row.map((w, k) => <Card key={k} w={w} i={r * 3 + k} ui={ui} />)}</div>
            ))}
          </div>
          <div className="bento" data-set="photo">
            {work.photo.map((w, i) => <Card key={i} w={w} i={i} ui={ui} />)}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="gallery" data-gallery data-reveal data-nv={work.video.length} data-np={work.photo.length} data-lv={t(ui, 'gallery.video_projects')} data-lp={t(ui, 'gallery.photo_projects')}>
      <Switch work={work} ui={ui} />
      <div className="gview" style={{ marginTop: 40 }}>
        <div className="gtrack" data-mode="video">
          {(['video', 'photo'] as const).map((mode) => (
            <div className={'gset' + (mode === 'video' ? ' live' : '')} data-set={mode} key={mode}>
              <div className="gstrip">{work[mode].map((w, i) => <Card key={i} w={w} i={i} ui={ui} />)}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="gbar" aria-hidden="true"><i></i></div>
      <div className="gfoot">
        <span className="micro" data-count>01—{pad2(work.video.length)} / {t(ui, 'gallery.video_projects')}</span>
        <span className="micro">{t(ui, 'gallery.tagline')}</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ services reel */
export function Reel({ services, ui }: { services: Service[]; ui: UI }) {
  const n = services.length;
  return (
    <section className="reel wrap" data-reel aria-label="Services">
      <div className="reel-pin">
        <div className="reel-stage">
          {services.map((s, i) => (
            <div className="rslide" data-i={i} key={i}>
              <div className="rtext">
                <div className="eyebrow"><span className="ln"><span>{pad2(i + 1)} / {t(ui, 'services.what_we_do')}</span></span></div>
                <h3><Lines lines={s.title} start={1} /></h3>
                <p><Lines lines={s.description} start={3} /></p>
              </div>
              <div className="rimg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} alt={s.alt} loading="lazy" />
                <div className="rcap">
                  <span className="idx">{pad2(i + 1)} / {pad2(n)}</span>
                  <div>
                    <h4><span className="ln" style={v('--i', 2)}><span>{s.caption_title}</span></span></h4>
                    <p><span className="ln" style={v('--i', 3)}><span>{s.caption_text}</span></span></p>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="rctl">
            <span className="pos">01 / {pad2(n)}</span>
            <span className="dots">
              {services.map((_, i) => (
                <button type="button" aria-label={'Service ' + (i + 1)} data-go={i} key={i}><i><b></b></i></button>
              ))}
            </span>
            <span className="rnav">
              <button type="button" className="circ" data-step="-1" aria-label="Previous service">←</button>
              <button type="button" className="circ lime" data-step="1" aria-label="Next service">→</button>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ inquiry form */
const ICON = {
  name: (
    <svg className="ico" viewBox="0 0 27 27" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="13.5" cy="9" r="4" /><path d="M6 23c.6-4.3 3.6-6.6 7.5-6.6S20.4 18.7 21 23" /></svg>
  ),
  mail: (
    <svg className="ico" viewBox="0 0 27 27" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><rect x="3" y="6" width="21" height="16" rx="2" /><path d="M3.5 7l10 7.5L23.5 7" /></svg>
  ),
  note: (
    <svg className="ico" viewBox="0 0 27 27" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M5 21l4-1 11-11-3-3L6 17l-1 4zM15 8l3 3" /></svg>
  ),
};

export function InquiryForm({ ui }: { ui: UI }) {
  return (
    <form className="fade" data-reveal data-form="3" noValidate
      data-invalid={t(ui, 'form.invalid')} data-sending={t(ui, 'form.sending')} data-thanks={t(ui, 'form.thanks')} data-error={t(ui, 'form.error')}>
      <label className="field">
        <span className="lab">{t(ui, 'form.name_label')}</span>
        <input type="text" name="name" placeholder={t(ui, 'form.name_ph')} autoComplete="name" />
        <span className="ul"></span><span className="acc"></span>{ICON.name}
      </label>
      <label className="field">
        <span className="lab">{t(ui, 'form.email_label')}</span>
        <input type="email" name="email" placeholder={t(ui, 'form.email_ph')} autoComplete="email" />
        <span className="ul"></span><span className="acc"></span>{ICON.mail}
      </label>
      <label className="field">
        <span className="lab">{t(ui, 'form.note_label')}</span>
        <textarea name="note" rows={1} placeholder={t(ui, 'form.note_ph')}></textarea>
        <span className="ul"></span><span className="acc"></span>{ICON.note}
      </label>
      <button type="submit" className="send">
        <span>{t(ui, 'form.send')}</span>
        <span className="ball">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 3 10 14" /><path d="M21 3 14.5 21l-4.5-7-7-4.5z" /></svg>
        </span>
      </button>
      <div className="form-note" role="status"></div>
    </form>
  );
}

/* ------------------------------------------------------------------ socials + footer */
const SOC_ICON: Record<string, React.ReactNode> = {
  instagram: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="24" height="24" rx="7" /><circle cx="16" cy="16" r="5.5" /><circle cx="24" cy="9" r="1.2" fill="#141711" stroke="none" /></svg>
  ),
  youtube: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="7" width="26" height="19" rx="6" /><path d="M13.5 12.5v8l7-4z" fill="#141711" stroke="none" /></svg>
  ),
  linkedin: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="24" height="24" rx="4" /><path d="M10.5 14v8M15.5 22v-8M15.5 17.5c0-2 1.4-3.5 3.3-3.5s3.2 1.4 3.2 3.6V22" /><circle cx="10.5" cy="10" r="1.2" fill="#141711" stroke="none" /></svg>
  ),
  facebook: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="24" height="24" rx="7" /><path d="M18.5 10.5h-2a2.5 2.5 0 0 0-2.5 2.5v15M11.5 17h7" /></svg>
  ),
  vimeo: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="24" height="24" rx="7" /><path d="M9 13.5l1.5-1c1.5 4.5 2.5 8 3.5 8 1.5 0 6-7 6-9.5 0-2-3-1-3.5 0" strokeLinejoin="round" /></svg>
  ),
};
const GENERIC = <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="16" cy="16" r="12" /><path d="M4 16h24M16 4c4 4 4 20 0 24M16 4c-4 4-4 20 0 24" /></svg>;

function Socials({ socials }: { socials: Social[] }) {
  return (
    <div className="socials">
      {socials.map((x) => (
        <a key={x.name} href={x.url}>{SOC_ICON[x.name.toLowerCase()] ?? GENERIC}{x.name}</a>
      ))}
    </div>
  );
}

export function Footer({ s, ui, socials, small }: { s: Settings; ui: UI; socials: Social[]; small?: boolean }) {
  const tel = s.contact_phone.replace(/[^+\d]/g, '');
  return (
    <footer className={'footer' + (small ? ' small' : '')} data-footer={small ? 'small' : 'big'}>
      <div className="rule grow" data-reveal></div>
      <div className="fmain" data-reveal>
        <div className="fbrand">
          <Logo />
          <div className="tag"><span className="ln"><span>{s.footer_tagline}</span></span></div>
        </div>
        <div className="fcol fade" style={v('--d', '150ms')}>
          <div className="micro">{t(ui, 'footer.contact')}</div>
          <a href={'mailto:' + s.contact_email}>{s.contact_email}</a>
          <a href={'tel:' + tel}>{s.contact_phone}</a>
        </div>
        <div className="fcol fade" style={v('--d', '250ms')}>
          <div className="micro">{t(ui, 'footer.social')}</div>
          <Socials socials={socials} />
        </div>
      </div>
      <div className="fcopy">© {new Date().getFullYear()} {t(ui, 'footer.rights')}</div>
    </footer>
  );
}
