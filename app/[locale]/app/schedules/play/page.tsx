import { use } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { ChildPlay } from '@/components/Schedule';

export default function Play({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  return <div className="container pad"><ChildPlay /></div>;
}
