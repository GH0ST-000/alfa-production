import type { Metadata } from 'next';
import Chrome from '@/components/Chrome';
import { Br, Lines } from '@/components/Logo';
import { Footer, Reel } from '@/components/Sections';
import { getSite } from '@/lib/api';
import { jsonLd, ldScript, pageMetadata } from '@/lib/seo';
import { href, isLang, t, tl, type Lang } from '@/lib/i18n';

type Props = { params: Promise<{ lang: string }> };
const langOf = async (params: Props['params']): Promise<Lang> => { const { lang } = await params; return isLang(lang) ? lang : 'en'; };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(await langOf(params), 'services');
}


export default async function Services({ params }: Props) {
  const lang = await langOf(params);
  const site = await getSite(lang);
  const { settings: s, socials, services, ui } = site;
  return (
    <Chrome page="services" lang={lang} ui={ui} socials={socials}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldScript(jsonLd(site, lang, 'services')) }} />
      {/* ================= SERVICES ================= */}
      <div className="page" data-page="services">
        <section className="sec" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <div className="sub-head" data-reveal>
            <h1 className="h1"><Lines lines={tl(ui, 'home.services_title')} /></h1>
            <p className="fade" style={{ ['--d' as string]: '200ms' }}><Br lines={tl(ui, 'services.page_lede')} /></p>
          </div>
        </section>
        <Reel services={services} ui={ui} />
        <Footer s={s} ui={ui} socials={socials} small />
      </div>
    </Chrome>
  );
}
