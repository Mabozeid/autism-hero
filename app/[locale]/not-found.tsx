import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('notFound');

  const quickLinks = [
    { href: '/app/communication', icon: '🗣️', label: t('board'), tone: 'sky' },
    { href: '/app/schedules', icon: '📅', label: t('schedules'), tone: 'mint' },
    { href: '/app/activities', icon: '🎯', label: t('activities'), tone: 'lav' }
  ] as const;

  return (
    <section className="not-found-wrap">
      <div className="container">
        <div className="not-found-card">
          <div className="not-found-badge" aria-hidden>
            <span className="not-found-icon">🧩</span>
            <span className="not-found-code">{t('code')}</span>
          </div>
          <p className="eyebrow">{t('eyebrow')}</p>
          <h1>{t('title')}</h1>
          <p className="lead center-block">{t('body')}</p>

          <div className="row gap center not-found-actions">
            <Link href="/" className="btn big">
              {t('home')}
            </Link>
          </div>

          <div className="not-found-links">
            {quickLinks.map((item) => (
              <Link key={item.href} href={item.href} className={`not-found-pill ${item.tone}`}>
                <span aria-hidden>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
