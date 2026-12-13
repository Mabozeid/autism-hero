import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import PageHead from '@/components/PageHead';
import { matchPage } from '@/lib/pages';

export default async function GenericPage({ params }: { params: Promise<{ locale: string; slug: string[] }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const def = matchPage('/' + slug.join('/'));
  if (!def) notFound();
  const t = await getTranslations({ locale, namespace: 'pages.' + def.id });
  const g = await getTranslations({ locale, namespace: 'generic' });
  const sections = t.raw('sections') as string[];
  return (
    <>
      <PageHead eyebrow={g('cat.' + def.cat)} title={t('title')} lead={g('note')} />
      <div className="container pad">
        <h2 className="h-sm">{g('sections')}</h2>
        <div className="grid3">
          {sections.map((s, i) => (
            <div key={i} className="card"><span className="num">{i + 1}</span><h3>{s}</h3></div>
          ))}
        </div>
        <p className="muted small-note">{g('design')}: {def.id}</p>
        <Link href="/" className="btn ghost">{g('back')}</Link>
      </div>
    </>
  );
}
