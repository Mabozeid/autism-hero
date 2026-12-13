import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import PageHead from '@/components/PageHead';
import { ScheduleBuilder } from '@/components/Schedule';

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('schedule');
  return (
    <>
      <PageHead title={t('title')} lead={t('lead')} />
      <div className="container pad"><ScheduleBuilder /></div>
    </>
  );
}
