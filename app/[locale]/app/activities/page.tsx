import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import PageHead from '@/components/PageHead';
import Games from '@/components/Games';

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('games');
  return (
    <>
      <PageHead title={t('title')} lead={t('lead')} />
      <div className="container pad"><Games /></div>
    </>
  );
}
