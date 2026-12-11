import type { Metadata } from 'next';
import Chrome from '@/components/Chrome';
import { Br, Lines } from '@/components/Logo';
import { Footer } from '@/components/Sections';
import { getSite } from '@/lib/api';
import { jsonLd, ldScript, pageMetadata } from '@/lib/seo';
import { href, isLang, t, tl, type Lang } from '@/lib/i18n';

type Props = { params: Promise<{ lang: string }> };
const langOf = async (params: Props['params']): Promise<Lang> => { const { lang } = await params; return isLang(lang) ? lang : 'en'; };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(await langOf(params), 'about');
}


const v = (name: string, value: string | number) => ({ [name]: value }) as React.CSSProperties;

export default async function About({ params }: Props) {
  const lang = await langOf(params);
  const site = await getSite(lang);
  const { settings: s, socials, ui } = site;
  return (
    <Chrome page="about" lang={lang} ui={ui} socials={socials}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldScript(jsonLd(site, lang, 'about')) }} />
      {/* ================= ABOUT ================= */}
      <div className="page" data-page="about">
        <section className="sec" style={{ paddingTop: 48 }}>
          <div className="about-grid">
            <div data-reveal>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="about-media clip" data-par style={{ aspectRatio: '780/744' }}><img className="zoom" src={s.about_image} alt={t(ui, 'about.image_alt')} /></div>
              <div className="micro fade" style={{ marginTop: 24, ['--d' as string]: '400ms' }}>{t(ui, 'about.caption')}</div>
            </div>
            <div data-reveal>
              <h1 className="h1" style={{ marginTop: 30 }}><Lines lines={s.about_title} /></h1>
              <p className="about-desc fade" style={v('--d', '250ms')}>{s.about_text}</p>
              <p className="about-close fade" style={v('--d', '350ms')}><Br lines={s.about_close} /></p>
              <div className="discip fade" style={v('--d', '450ms')}><span>{t(ui, 'discip.idea')}</span><span className="a">→</span><span>{t(ui, 'discip.image')}</span><span className="a">→</span><span>{t(ui, 'discip.impact')}</span></div>
            </div>
          </div>
        </section>
        <Footer s={s} ui={ui} socials={socials} small />
      </div>
    </Chrome>
  );
}
