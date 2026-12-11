import Chrome from '@/components/Chrome';
import { Br, Lines } from '@/components/Logo';
import { Footer, Gallery, Hero, InquiryForm, Reel } from '@/components/Sections';
import { getSite } from '@/lib/api';

const v = (name: string, value: string | number) => ({ [name]: value }) as React.CSSProperties;

export default async function Home() {
  const { settings: s, socials, work, services } = await getSite();
  return (
    <Chrome page="index" socials={socials}>
      {/* ================= HOME ================= */}
      <div className="page" data-page="home">
        <Hero s={s} />

        <section className="sec" id="home-work" aria-labelledby="hw-t">
          <div className="sec-head" data-reveal>
            <div>
              <div className="eyebrow fade">01 / Selected work</div>
              <h2 className="h1" id="hw-t"><span className="ln"><span>Selected work.</span></span></h2>
              <p className="lede fade" style={v('--d', '200ms')}><Br lines={s.hero_subtitle} /></p>
            </div>
            <div className="head-side">
              <a className="link-arrow fade" href="/work">View all work <span className="arr"></span></a>
            </div>
          </div>
          <Gallery work={work} />
          <div className="mob-more"><a className="link-arrow" href="/work">View all work <span className="arr"></span></a></div>
        </section>

        <section className="sec" aria-labelledby="hs-t" style={{ paddingBottom: 0 }}>
          <div className="sec-head" data-reveal>
            <div>
              <div className="eyebrow fade">02 / Services</div>
              <h2 className="h1" id="hs-t"><Lines lines={['Good ideas.', 'Powerful images.']} /></h2>
              <p className="lede fade" style={v('--d', '200ms')}>From the first idea to the final frame.</p>
            </div>
            <div className="head-side">
              <a className="link-arrow fade" href="/services">All services <span className="arr"></span></a>
            </div>
          </div>
        </section>
        <Reel services={services} />

        <section className="sec" aria-labelledby="hc-t">
          <div className="contact-grid">
            <div data-reveal>
              <h2 className="h1" id="hc-t"><Lines lines={s.contact_title} /></h2>
              <p className="contact-intro fade" style={v('--d', '250ms')}><Br lines={s.contact_intro} /></p>
              <div className="sec-link fade" style={v('--d', '300ms')}><a className="link-arrow" href="/contact">Contact page <span className="arr"></span></a></div>
              <div className="micro fade" style={{ ['--d' as string]: '500ms', marginTop: 40 }}>Open to new collaborations</div>
            </div>
            <InquiryForm />
          </div>
        </section>

        <section className="sec" aria-labelledby="ha-t">
          <div className="about-grid">
            <div data-reveal>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="about-media clip" data-par><img className="zoom" src={s.about_image} alt="Behind the scenes on set: a camera operator and crew shooting a studio scene" /></div>
              <div className="micro fade" style={{ marginTop: 24, ['--d' as string]: '400ms' }}>Photography &amp; film / a different way of seeing</div>
            </div>
            <div data-reveal>
              <h2 className="h1" id="ha-t"><Lines lines={s.about_title} /></h2>
              <p className="about-desc fade" style={v('--d', '250ms')}>{s.about_text}</p>
              <p className="about-close fade" style={v('--d', '350ms')}><Br lines={s.about_close} /></p>
              <div className="sec-link fade" style={{ ['--d' as string]: '400ms', marginBottom: 8 }}><a className="link-arrow" href="/about">About the studio <span className="arr"></span></a></div>
              <div className="discip fade" style={v('--d', '450ms')}><span>IDEA</span><span className="a">→</span><span>IMAGE</span><span className="a">→</span><span>IMPACT</span></div>
            </div>
          </div>
        </section>

        <Footer s={s} socials={socials} />
      </div>
    </Chrome>
  );
}
