import type { Metadata } from 'next';
import Chrome from '@/components/Chrome';
import { Br, Lines } from '@/components/Logo';
import { Footer, InquiryForm } from '@/components/Sections';
import { getSite } from '@/lib/api';
import { jsonLd, ldScript, pageMetadata } from '@/lib/seo';
import { href, isLang, t, tl, type Lang } from '@/lib/i18n';

type Props = { params: Promise<{ lang: string }> };
const langOf = async (params: Props['params']): Promise<Lang> => { const { lang } = await params; return isLang(lang) ? lang : 'en'; };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(await langOf(params), 'contact');
}


export default async function Contact({ params }: Props) {
  const lang = await langOf(params);
  const site = await getSite(lang);
  const { settings: s, socials, ui } = site;
  return (
    <Chrome page="contact" lang={lang} ui={ui} socials={socials}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldScript(jsonLd(site, lang, 'contact')) }} />
      {/* ================= CONTACT ================= */}
      <div className="page" data-page="contact">
        <section className="sec" style={{ paddingTop: 40 }}>
          <div className="contact-grid" style={{ marginTop: 0 }}>
            <div data-reveal>
              <h1 className="h1" style={{ fontSize: 'clamp(52px,5.83vw,112px)' }}><Lines lines={s.contact_title} /></h1>
              <p className="contact-intro fade" style={{ ['--d' as string]: '250ms' }}><Br lines={s.contact_intro} /></p>
              <p className="fade" style={{ ['--d' as string]: '500ms', margin: '50px 0 0', color: 'var(--gray)', fontSize: 17, lineHeight: 1.2 }}><Br lines={s.hero_subtitle} /></p>
            </div>
            <InquiryForm ui={ui} />
          </div>
        </section>
        <Footer s={s} ui={ui} socials={socials} small />
      </div>
    </Chrome>
  );
}
