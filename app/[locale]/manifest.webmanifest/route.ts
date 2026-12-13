import { routing } from '@/i18n/routing';

export const dynamic = 'force-static';
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const NAMES = {
  ar: { name: 'Autism Hero | أوتيزم هيرو', short_name: 'Autism Hero', description: 'جداول بالصور، بطاقات تواصل ناطقة، أنشطة وملاحظات للأهل في مكان واحد.' },
  en: { name: 'Autism Hero', short_name: 'Autism Hero', description: 'Picture schedules, talking communication cards, activities and parent notes in one place.' }
} as const;

export async function GET(_req: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const l = locale === 'en' ? 'en' : 'ar';
  const prefix = l === 'en' ? '/en' : '';
  const manifest = {
    id: prefix || '/',
    ...NAMES[l],
    lang: l,
    dir: l === 'ar' ? 'rtl' : 'ltr',
    start_url: `${prefix || '/'}?source=pwa`,
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: '#F2F8FE',
    theme_color: '#007D76',
    categories: ['education', 'lifestyle'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
    ],
    shortcuts: [
      { name: l === 'ar' ? 'لوحة التواصل' : 'Communication board', url: `${prefix}/app/communication` },
      { name: l === 'ar' ? 'الجدول اليومي' : 'Daily schedule', url: `${prefix}/app/schedules` }
    ]
  };
  return new Response(JSON.stringify(manifest), { headers: { 'Content-Type': 'application/manifest+json' } });
}
