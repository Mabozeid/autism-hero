'use client';
import { useTranslations } from 'next-intl';
import { useInstall, useOfflineReady } from '@/lib/pwa';
import InstallButton from './InstallButton';

export default function InstallStatus() {
  const t = useTranslations('pwa');
  const ready = useOfflineReady();
  const { standalone, canInstall } = useInstall();
  return (
    <div className="panel status">
      <p>{ready ? '✅ ' + t('ready') : '⏳ ' + t('notReady')}</p>
      <p>{standalone ? '✅ ' + t('installed') : canInstall ? t('canInstall') : t('useSteps')}</p>
      <InstallButton className="btn" />
    </div>
  );
}
