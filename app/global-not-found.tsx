import type { Metadata } from 'next';
import { Noto_Sans_Arabic, Inter } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

const arabic = Noto_Sans_Arabic({ subsets: ['arabic'], variable: '--font-ar', display: 'swap' });
const latin = Inter({ subsets: ['latin'], variable: '--font-en', display: 'swap' });

export const metadata: Metadata = {
  title: '404 | Autism Hero',
  description: 'الصفحة غير موجودة — Page not found'
};

export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl" className={`${arabic.variable} ${latin.variable}`}>
      <body>
        <main className="not-found-wrap global-404">
          <div className="container">
            <div className="not-found-card">
              <div className="not-found-badge" aria-hidden>
                <span className="not-found-icon">🧩</span>
                <span className="not-found-code">404</span>
              </div>
              <p className="eyebrow">Autism Hero</p>
              <h1>مش لاقيين الصفحة دي</h1>
              <p className="lead center-block">
                الرابط مش موجود أو اتغيّر. تقدر ترجع للصفحة الرئيسية بالعربي أو الإنجليزي.
              </p>
              <div className="row gap center not-found-actions">
                <Link href="/" className="btn big">الرجوع للرئيسية</Link>
                <Link href="/en" className="btn secondary big">English Home</Link>
              </div>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
