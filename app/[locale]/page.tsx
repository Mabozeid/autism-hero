import { use } from 'react';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { words } from '@/lib/words';
import fs from 'node:fs';
import path from 'node:path';

export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations('home');
  const hasHero = fs.existsSync(path.join(process.cwd(), 'public/brand/hero.jpg'));
  const demo = ['want', 'water', 'dog', 'happy'].map((id) => words.find((w) => w.id === id)!);
  const icons = ['📅', '🗣️', '📝'];
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="chip">{t('badge')}</span>
            <h1>{t('h1a')}<br />{t('h1b')}</h1>
            <p className="lead">{t('lead')}</p>
            <div className="row gap">
              <Link href="/features" className="btn">{t('cta1')}</Link>
              <Link href="/app/communication" className="btn secondary">{t('cta2')}</Link>
            </div>
          </div>
          <div className="photo-well">
            {hasHero
              // eslint-disable-next-line @next/next/no-img-element
              ? <img src="/brand/hero.jpg" alt="" />
              : <div className="photo-ph" role="img" aria-label={t('photo')}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/brand/logo.png" alt="" /></div>}
          </div>
        </div>
      </section>

      <section className="container features">
        {(t.raw('features') as { t: string; d: string; k: string }[]).map((f, i) => (
          <div key={i} className="card">
            <span className={'iconbox ' + f.k} aria-hidden>{icons[i]}</span>
            <h3>{f.t}</h3>
            <p>{f.d}</p>
          </div>
        ))}
      </section>

      <section className="container aac-teaser">
        <div>
          <h2>{t('aacTitle')}</h2>
          <p className="lead">{t('aacLead')}</p>
          <Link href="/app/communication" className="btn">{t('aacCta')}</Link>
        </div>
        <div className="mini-cards" aria-hidden>
          {demo.map((w) => (
            <div key={w.id} className={'aac-card ' + w.color}><span className="sym">{w.symbol}</span><span className="lbl">{locale === 'ar' ? w.ar : w.en}</span></div>
          ))}
        </div>
      </section>

      <section className="container how">
        <h2>{t('howTitle')}</h2>
        <ol className="how-steps">
          {(t.raw('steps') as { t: string; d: string }[]).map((s, i) => (
            <li key={i}><span className="num">{i + 1}</span><div><b>{s.t}</b><p>{s.d}</p></div></li>
          ))}
        </ol>
      </section>

      <section className="container">
        <div className="reassure">
          <h2>{t('reassureTitle')}</h2>
          <p>{t('reassure')}</p>
        </div>
      </section>

      <section className="container final">
        <h2>{t('finalTitle')}</h2>
        <p className="lead">{t('finalBody')}</p>
        <Link href="/app" className="btn big">{t('finalCta')}</Link>
      </section>
    </>
  );
}
