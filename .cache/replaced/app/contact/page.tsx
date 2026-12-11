import type { Metadata } from 'next';
import Chrome from '@/components/Chrome';
import { Br, Lines } from '@/components/Logo';
import { Footer, InquiryForm } from '@/components/Sections';
import { getSite } from '@/lib/api';

export const metadata: Metadata = { title: 'Contact — Photo / Film Production' };

export default async function Contact() {
  const { settings: s, socials } = await getSite();
  return (
    <Chrome page="contact" socials={socials}>
      {/* ================= CONTACT ================= */}
      <div className="page" data-page="contact">
        <section className="sec" style={{ paddingTop: 40 }}>
          <div className="contact-grid" style={{ marginTop: 0 }}>
            <div data-reveal>
              <h1 className="h1" style={{ fontSize: 'clamp(52px,5.83vw,112px)' }}><Lines lines={s.contact_title} /></h1>
              <p className="contact-intro fade" style={{ ['--d' as string]: '250ms' }}><Br lines={s.contact_intro} /></p>
              <p className="fade" style={{ ['--d' as string]: '500ms', margin: '50px 0 0', color: 'var(--gray)', fontSize: 17, lineHeight: 1.2 }}><Br lines={s.hero_subtitle} /></p>
            </div>
            <InquiryForm />
          </div>
        </section>
        <Footer s={s} socials={socials} small />
      </div>
    </Chrome>
  );
}
