import type { Metadata, Viewport } from 'next';
import { Noto_Sans_Arabic, Inter } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Logo from '@/components/Logo';
import PwaClient from '@/components/PwaClient';
import '@fontsource/noto-color-emoji/emoji.css';
import '../globals.css';

const arabic = Noto_Sans_Arabic({ subsets: ['arabic'], variable: '--font-ar', display: 'swap' });
const latin = Inter({ subsets: ['latin'], variable: '--font-en', display: 'swap' });

export const viewport: Viewport = { themeColor: '#007D76', width: 'device-width', initialScale: 1 };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: safeLocale, namespace: 'meta' });
  return {
    title: t('title'),
    description: t('description'),
    manifest: `/${safeLocale}/manifest.webmanifest`,
    icons: { icon: [{ url: '/icons/favicon-48.png', sizes: '48x48', type: 'image/png' }, { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }], apple: '/icons/apple-touch-icon.png' },
    appleWebApp: { capable: true, title: 'Autism Hero', statusBarStyle: 'default' }
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className={`${arabic.variable} ${latin.variable}`}>
      <body>
        <NextIntlClientProvider>
          <PwaClient />
          <Header logo={<Logo />} />
          <main id="main">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
