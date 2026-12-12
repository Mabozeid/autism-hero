'use client';
import { useTranslations } from 'next-intl';
import { useInstall } from '@/lib/pwa';

export default function InstallButton({ className = 'btn small' }: { className?: string }) {
  const t = useTranslations('pwa');
  const { canInstall, install } = useInstall();
  if (!canInstall) return null;
  return <button className={className} onClick={install}>⬇ {t('install')}</button>;
}
