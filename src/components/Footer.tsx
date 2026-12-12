import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import Logo from './Logo';

export default function Footer() {
  const t = useTranslations('footer');
  const n = useTranslations('nav');
  const p = useTranslations('pwa');
  return (
    <footer className="site-footer">
      <div className="container foot-grid">
        <div>
          <Logo height={44} />
          <p className="muted">{t('about')}</p>
        </div>
        <div>
          <h4>{t('product')}</h4>
          <ul>
            <li><Link href="/features">{n('features')}</Link></li>
            <li><Link href="/app/communication">{n('communication')}</Link></li>
            <li><Link href="/app/schedules">{n('schedules')}</Link></li>
            <li><Link href="/app/activities">{n('activities')}</Link></li>
            <li><Link href="/pricing">{n('pricing')}</Link></li>
          </ul>
        </div>
        <div>
          <h4>{t('company')}</h4>
          <ul>
            <li><Link href="/about">{t('about_link')}</Link></li>
            <li><Link href="/articles">{n('articles')}</Link></li>
            <li><Link href="/contact">{n('contact')}</Link></li>
            <li><Link href="/app/help">{t('help')}</Link></li>
            <li><Link href="/install">{p('footerLink')}</Link></li>
          </ul>
        </div>
        <div>
          <h4>{t('legal')}</h4>
          <ul>
            <li><Link href="/privacy">{t('privacy')}</Link></li>
            <li><Link href="/terms">{t('terms')}</Link></li>
          </ul>
        </div>
      </div>
      <div className="container copy">{t('rights')}</div>
    </footer>
  );
}
