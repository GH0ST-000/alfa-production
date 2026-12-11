import type { Metadata } from 'next';
import { preload } from 'react-dom';
import Chrome from '@/components/Chrome';
import { Br, Lines } from '@/components/Logo';
import { Footer, Gallery, Hero, InquiryForm, Reel } from '@/components/Sections';
import { getSite } from '@/lib/api';
import { jsonLd, ldScript, pageMetadata } from '@/lib/seo';
import { href, isLang, t, tl, type Lang } from '@/lib/i18n';

type Props = { params: Promise<{ lang: string }> };
const langOf = async (params: Props['params']): Promise<Lang> => { const { lang } = await params; return isLang(lang) ? lang : 'en'; };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(await langOf(params), 'home');
}

const v = (name: string, value: string | number) => ({ [name]: value }) as React.CSSProperties;

export default async function Home({ params }: Props) {
  const lang = await langOf(params);
  const site = await getSite(lang);
  const { settings: s, socials, work, services, ui } = site;
  preload(s.hero_poster, { as: 'image', fetchPriority: 'high' }); // LCP: the hero poster
  return (
    <Chrome page="index" lang={lang} ui={ui} socials={socials}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldScript(jsonLd(site, lang, 'home')) }} />
      {/* ================= HOME ================= */}
      <div className="page" data-page="home">
        <Hero s={s} ui={ui} />

        <section className="sec" id="home-work" aria-labelledby="hw-t">
          <div className="sec-head" data-reveal>
            <div>
              <div className="eyebrow fade">01 / Selected work</div>
              <h2 className="h1" id="hw-t"><span className="ln"><span>{t(ui, 'home.work_title')}</span></span></h2>
              <p className="lede fade" style={v('--d', '200ms')}><Br lines={s.hero_subtitle} /></p>
            </div>
            <div className="head-side">
              <a className="link-arrow fade" href={href(lang, '/work')}>{t(ui, 'home.view_all')} <span className="arr"></span></a>
            </div>
          </div>
          <Gallery work={work} lang={lang} ui={ui} />
          <div className="mob-more"><a className="link-arrow" href={href(lang, '/work')}>{t(ui, 'home.view_all')} <span className="arr"></span></a></div>
        </section>

        <section className="sec" aria-labelledby="hs-t" style={{ paddingBottom: 0 }}>
          <div className="sec-head" data-reveal>
            <div>
              <div className="eyebrow fade">02 / Services</div>
              <h2 className="h1" id="hs-t"><Lines lines={tl(ui, 'home.services_title')} /></h2>
              <p className="lede fade" style={v('--d', '200ms')}>{t(ui, 'home.services_lede')}</p>
            </div>
            <div className="head-side">
              <a className="link-arrow fade" href={href(lang, '/services')}>{t(ui, 'home.all_services')} <span className="arr"></span></a>
            </div>
          </div>
        </section>
        <Reel services={services} ui={ui} />

        <section className="sec" aria-labelledby="hc-t">
          <div className="contact-grid">
            <div data-reveal>
              <h2 className="h1" id="hc-t"><Lines lines={s.contact_title} /></h2>
              <p className="contact-intro fade" style={v('--d', '250ms')}><Br lines={s.contact_intro} /></p>
              <div className="sec-link fade" style={v('--d', '300ms')}><a className="link-arrow" href={href(lang, '/contact')}>{t(ui, 'home.contact_page')} <span className="arr"></span></a></div>
              <div className="micro fade" style={{ ['--d' as string]: '500ms', marginTop: 40 }}>{t(ui, 'home.open_collab')}</div>
            </div>
            <InquiryForm ui={ui} />
          </div>
        </section>

        <section className="sec" aria-labelledby="ha-t">
          <div className="about-grid">
            <div data-reveal>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="about-media clip" data-par><img className="zoom" src={s.about_image} alt={t(ui, 'about.image_alt')} /></div>
              <div className="micro fade" style={{ marginTop: 24, ['--d' as string]: '400ms' }}>{t(ui, 'home.about_caption')}</div>
            </div>
            <div data-reveal>
              <h2 className="h1" id="ha-t"><Lines lines={s.about_title} /></h2>
              <p className="about-desc fade" style={v('--d', '250ms')}>{s.about_text}</p>
              <p className="about-close fade" style={v('--d', '350ms')}><Br lines={s.about_close} /></p>
              <div className="sec-link fade" style={{ ['--d' as string]: '400ms', marginBottom: 8 }}><a className="link-arrow" href={href(lang, '/about')}>{t(ui, 'home.about_link')} <span className="arr"></span></a></div>
              <div className="discip fade" style={v('--d', '450ms')}><span>{t(ui, 'discip.idea')}</span><span className="a">→</span><span>{t(ui, 'discip.image')}</span><span className="a">→</span><span>{t(ui, 'discip.impact')}</span></div>
            </div>
          </div>
        </section>

        <Footer s={s} ui={ui} socials={socials} />
      </div>
    </Chrome>
  );
}
