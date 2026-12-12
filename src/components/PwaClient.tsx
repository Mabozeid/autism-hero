'use client';
import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useOnline } from '@/lib/pwa';

// Registers the service worker (production builds only) and shows a notice while offline.
export default function PwaClient() {
  const t = useTranslations('pwa');
  const online = useOnline();
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    if (process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
    } else {
      // npm run dev: remove any worker left by an earlier production run on this address, so dev never shows stale pages.
      navigator.serviceWorker.getRegistrations().then((rs) => rs.forEach((r) => r.unregister()));
      if ('caches' in window) caches.keys().then((ks) => ks.filter((k) => k.startsWith('ah-')).forEach((k) => caches.delete(k)));
    }
  }, []);
  if (online) return null;
  return <div className="offline-bar" role="status">{t('offlineBar')}</div>;
}
