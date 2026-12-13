import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import PageHead from '@/components/PageHead';

export default function Offline({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('pwa');
  return (
    <>
      <PageHead title={t('offlinePageTitle')} lead={t('offlinePageBody')} />
      <div className="container pad row gap">
        <Link href="/app/communication" className="btn">{t('toBoard')}</Link>
        <Link href="/app/schedules" className="btn ghost">{t('toSchedules')}</Link>
        <Link href="/" className="btn ghost">{t('toHome')}</Link>
      </div>
    </>
  );
}
