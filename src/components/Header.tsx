'use client';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import InstallButton from './InstallButton';

export default function Header({ logo }: { logo: React.ReactNode }) {
  const t = useTranslations('nav');
  const p = useTranslations('pwa');
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const other = locale === 'ar' ? 'en' : 'ar';
  const items = [
    ['/', t('home')],
    ['/features', t('features')],
    ['/app/communication', t('communication')],
    ['/app/schedules', t('schedules')],
    ['/app/activities', t('activities')],
    ['/articles', t('articles')],
    ['/contact', t('contact')]
  ] as const;
  const isActive = (h: string) => (h === '/' ? pathname === '/' : pathname.startsWith(h));
  return (
    <header className="site-header">
      <div className="container bar">
        <Link href="/" className="logo-link" aria-label="Autism Hero">{logo}</Link>
        <nav className={'nav' + (open ? ' open' : '')} aria-label="Main">
          {items.map(([h, label]) => (
            <Link key={h} href={h} className={isActive(h) ? 'active' : ''} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link href="/install" className="nav-extra" onClick={() => setOpen(false)}>⬇ {p('install')}</Link>
        </nav>
        <div className="bar-actions">
          <Link href={pathname} locale={other} className="lang" aria-label={t('languageLabel')} lang={other}>{t('language')}</Link>
          <InstallButton className="btn secondary small hide-sm" />
          <Link href="/login" className="btn ghost small hide-sm">{t('signin')}</Link>
          <Link href="/signup" className="btn small hide-sm">{t('signup')}</Link>
          <button className="burger" aria-expanded={open} aria-label={t('menu')} onClick={() => setOpen(!open)}>☰</button>
        </div>
      </div>
    </header>
  );
}
