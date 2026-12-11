import type { Metadata } from 'next';
import Chrome from '@/components/Chrome';
import { Footer, Gallery } from '@/components/Sections';
import { getSite } from '@/lib/api';

export const metadata: Metadata = { title: 'Work — Photo / Film Production' };

export default async function Work() {
  const { settings: s, socials, work } = await getSite();
  return (
    <Chrome page="work" socials={socials}>
      {/* ================= WORK ================= */}
      <div className="page" data-page="work">
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="sub-head" data-reveal>
            <h1 className="h1"><span className="ln"><span>Selected work.</span></span></h1>
            <p className="fade" style={{ ['--d' as string]: '200ms' }}>Photography &amp; film.<br />A different way of seeing.</p>
          </div>
          <Gallery work={work} />
        </section>
        <Footer s={s} socials={socials} small />
      </div>
    </Chrome>
  );
}
