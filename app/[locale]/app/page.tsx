import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import PageHead from '@/components/PageHead';

export default function Dashboard({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('dash');
  return (
    <>
      <PageHead title={t('title')} lead={t('lead')} />
      <div className="container grid2">
        {(t.raw('cards') as { t: string; d: string; h: string }[]).map((c) => (
          <Link key={c.h} href={c.h} className="card link-card"><h3>{c.t}</h3><p>{c.d}</p></Link>
        ))}
      </div>
      <div className="container"><Link href="/features" className="btn ghost">{t('allPages')}</Link></div>
    </>
  );
}
