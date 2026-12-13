import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import PageHead from '@/components/PageHead';
import { ObservationForm } from '@/components/Forms';

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('obs');
  return (
    <>
      <PageHead title={t('title')} lead={t('lead')} />
      <div className="container pad"><ObservationForm /></div>
    </>
  );
}
