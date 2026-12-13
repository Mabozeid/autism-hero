import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import PageHead from '@/components/PageHead';
import InstallStatus from '@/components/InstallStatus';

export default function InstallPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('pwa');
  const groups = t.raw('groups') as { t: string; steps: string[] }[];
  return (
    <>
      <PageHead title={t('title')} lead={t('lead')} />
      <div className="container pad">
        <InstallStatus />
        <div className="grid3 install-grid">
          {groups.map((g) => (
            <section key={g.t} className="card">
              <div><h3>{g.t}</h3>
                <ol className="plain-steps">{g.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
              </div>
            </section>
          ))}
        </div>
        <div className="reassure"><h2>{t('offlineTitle')}</h2><p>{t('offlineBody')}</p><p><b>{t('httpsTitle')}</b> {t('httpsBody')}</p></div>
      </div>
    </>
  );
}
