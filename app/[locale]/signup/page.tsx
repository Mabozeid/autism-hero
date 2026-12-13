import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import PageHead from '@/components/PageHead';
import { AuthForm } from '@/components/Forms';

export default function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('pages.10');
  return (<><PageHead title={t('title')} /><div className="container pad"><AuthForm mode="signup" /></div></>);
}
