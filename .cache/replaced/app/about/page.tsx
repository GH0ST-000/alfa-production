import type { Metadata } from 'next';
import Chrome from '@/components/Chrome';
import { Br, Lines } from '@/components/Logo';
import { Footer } from '@/components/Sections';
import { getSite } from '@/lib/api';

export const metadata: Metadata = { title: 'About — Photo / Film Production' };

const v = (name: string, value: string | number) => ({ [name]: value }) as React.CSSProperties;

export default async function About() {
  const { settings: s, socials } = await getSite();
  return (
    <Chrome page="about" socials={socials}>
      {/* ================= ABOUT ================= */}
      <div className="page" data-page="about">
        <section className="sec" style={{ paddingTop: 48 }}>
          <div className="about-grid">
            <div data-reveal>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="about-media clip" data-par style={{ aspectRatio: '780/744' }}><img className="zoom" src={s.about_image} alt="Behind the scenes on set: a camera operator and crew shooting a studio scene" /></div>
              <div className="micro fade" style={{ marginTop: 24, ['--d' as string]: '400ms' }}>Behind the frame / an independent point of view</div>
            </div>
            <div data-reveal>
              <h1 className="h1" style={{ marginTop: 30 }}><Lines lines={s.about_title} /></h1>
              <p className="about-desc fade" style={v('--d', '250ms')}>{s.about_text}</p>
              <p className="about-close fade" style={v('--d', '350ms')}><Br lines={s.about_close} /></p>
              <div className="discip fade" style={v('--d', '450ms')}><span>IDEA</span><span className="a">→</span><span>IMAGE</span><span className="a">→</span><span>IMPACT</span></div>
            </div>
          </div>
        </section>
        <Footer s={s} socials={socials} small />
      </div>
    </Chrome>
  );
}
