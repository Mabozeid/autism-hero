import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import PageHead from '@/components/PageHead';

export default function NotFound() {
  const t = useTranslations('notFound');
  return (<><PageHead title={t('title')} lead={t('body')} /><div className="container pad"><Link href="/" className="btn">←</Link></div></>);
}
