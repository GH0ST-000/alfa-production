import type { Metadata } from 'next';
import Chrome from '@/components/Chrome';
import { Br } from '@/components/Logo';
import { Footer, Gallery } from '@/components/Sections';
import { getSite } from '@/lib/api';
import { jsonLd, ldScript, pageMetadata } from '@/lib/seo';
import { href, isLang, t, tl, type Lang } from '@/lib/i18n';

type Props = { params: Promise<{ lang: string }> };
const langOf = async (params: Props['params']): Promise<Lang> => { const { lang } = await params; return isLang(lang) ? lang : 'en'; };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(await langOf(params), 'work');
}


export default async function Work({ params }: Props) {
  const lang = await langOf(params);
  const site = await getSite(lang);
  const { settings: s, socials, work, ui } = site;
  return (
    <Chrome page="work" lang={lang} ui={ui} socials={socials}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldScript(jsonLd(site, lang, 'work')) }} />
      {/* ================= WORK ================= */}
      <div className="page" data-page="work">
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="sub-head" data-reveal>
            <h1 className="h1"><span className="ln"><span>{t(ui, 'home.work_title')}</span></span></h1>
            <p className="fade" style={{ ['--d' as string]: '200ms' }}><Br lines={tl(ui, 'work.lede')} /></p>
          </div>
          <Gallery work={work} lang={lang} ui={ui} grid />
        </section>
        <Footer s={s} ui={ui} socials={socials} small />
      </div>
    </Chrome>
  );
}
