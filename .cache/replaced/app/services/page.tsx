import type { Metadata } from 'next';
import Chrome from '@/components/Chrome';
import { Lines } from '@/components/Logo';
import { Footer, Reel } from '@/components/Sections';
import { getSite } from '@/lib/api';

export const metadata: Metadata = { title: 'Services — Photo / Film Production' };

export default async function Services() {
  const { settings: s, socials, services } = await getSite();
  return (
    <Chrome page="services" socials={socials}>
      {/* ================= SERVICES ================= */}
      <div className="page" data-page="services">
        <section className="sec" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <div className="sub-head" data-reveal>
            <h1 className="h1"><Lines lines={['Good ideas.', 'Powerful images.']} /></h1>
            <p className="fade" style={{ ['--d' as string]: '200ms' }}>From the first idea to the final frame.<br />Four disciplines. One shared vision.</p>
          </div>
        </section>
        <Reel services={services} />
        <Footer s={s} socials={socials} small />
      </div>
    </Chrome>
  );
}
