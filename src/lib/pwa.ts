'use client';
import { useEffect, useState } from 'react';

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
let deferred: BIPEvent | null = null;
const listeners = new Set<() => void>();
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e as BIPEvent; listeners.forEach((l) => l()); });
  window.addEventListener('appinstalled', () => { deferred = null; listeners.forEach((l) => l()); });
}

export function useInstall() {
  const [, tick] = useState(0);
  const [standalone, setStandalone] = useState(false);
  useEffect(() => {
    const l = () => tick((n) => n + 1);
    listeners.add(l); l();
    setStandalone(window.matchMedia('(display-mode: standalone)').matches);
    return () => { listeners.delete(l); };
  }, []);
  return {
    canInstall: !!deferred && !standalone,
    standalone,
    install: async () => { if (!deferred) return; await deferred.prompt(); await deferred.userChoice; deferred = null; listeners.forEach((l) => l()); }
  };
}

export function useOnline() {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const u = () => setOnline(navigator.onLine);
    u();
    window.addEventListener('online', u); window.addEventListener('offline', u);
    return () => { window.removeEventListener('online', u); window.removeEventListener('offline', u); };
  }, []);
  return online;
}

export function useOfflineReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.ready.then(() => setReady(true)).catch(() => {});
  }, []);
  return ready;
}
