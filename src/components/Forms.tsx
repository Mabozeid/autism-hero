'use client';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

export function ContactForm() {
  const t = useTranslations('form');
  const [ok, setOk] = useState(false);
  return (
    <form className="panel form" onSubmit={(e) => { e.preventDefault(); setOk(true); }}>
      <label>{t('name')}<input required name="name" autoComplete="name" /></label>
      <label>{t('email')}<input required type="email" name="email" autoComplete="email" dir="ltr" /></label>
      <label>{t('message')}<textarea required name="message" rows={5} /></label>
      <button className="btn" type="submit">{t('send')}</button>
      <p className="muted small-note">{t('demo')}</p>
      {ok && <p className="notice" role="status">{t('okContact')}</p>}
    </form>
  );
}

export function AuthForm({ mode }: { mode: 'signin' | 'signup' }) {
  const t = useTranslations('form');
  const [ok, setOk] = useState(false);
  return (
    <form className="panel form narrow" onSubmit={(e) => { e.preventDefault(); setOk(true); }}>
      {mode === 'signup' && <label>{t('name')}<input required name="name" autoComplete="name" /></label>}
      <label>{t('email')}<input required type="email" name="email" autoComplete="email" dir="ltr" /></label>
      <label>{t('password')}<input required type="password" name="password" minLength={8} autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} dir="ltr" /></label>
      {mode === 'signup' && <label className="check"><input required type="checkbox" /> {t('consent')}</label>}
      <button className="btn" type="submit">{mode === 'signin' ? t('signin') : t('signup')}</button>
      <p className="muted small-note">{t('demo')}</p>
      {ok && <p className="notice" role="status">{t('okAuth')}</p>}
    </form>
  );
}

type Obs = { date: string; context: string; noticed: string; helped: string };
export function ObservationForm() {
  const t = useTranslations('obs');
  const [list, setList] = useState<Obs[]>([]);
  useEffect(() => {
    try { setList(JSON.parse(localStorage.getItem('ah.obs') || '[]')); } catch {}
  }, []);
  const [saved, setSaved] = useState(false);
  return (
    <div className="two-col">
      <form className="panel form" onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const o = Object.fromEntries(f.entries()) as unknown as Obs;
        const next = [o, ...list].slice(0, 20);
        setList(next); localStorage.setItem('ah.obs', JSON.stringify(next)); setSaved(true); e.currentTarget.reset();
      }}>
        <label>{t('date')}<input type="date" name="date" required /></label>
        <label>{t('context')}<input name="context" /></label>
        <label>{t('noticed')}<textarea name="noticed" rows={4} required /></label>
        <label>{t('helped')}<textarea name="helped" rows={3} /></label>
        <button className="btn" type="submit">{t('save')}</button>
        {saved && <p className="notice" role="status">{t('saved')}</p>}
      </form>
      <section className="panel">
        <h2>{t('recent')}</h2>
        {list.length === 0 ? <p className="muted">{t('none')}</p> : (
          <ul className="obs-list">{list.map((o, i) => (
            <li key={i}><b>{o.date}</b> {o.context && <span className="muted">· {o.context}</span>}<p>{o.noticed}</p>{o.helped && <p className="muted">↳ {o.helped}</p>}</li>
          ))}</ul>
        )}
      </section>
    </div>
  );
}
