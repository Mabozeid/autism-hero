'use client';
import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useGender } from '@/lib/gender';
import { isGenderedWord, wordLabel, wordSpeechText, words } from '@/lib/words';
import { speakWord, stopSpeech, type Lang } from '@/lib/speech';

const KEY = 'ah.schedule';
const lib = words.filter((w) => w.cat === 'routine' || w.cat === 'actions');
const byId = Object.fromEntries(words.map((w) => [w.id, w]));
const SAMPLE = ['wake', 'teeth', 'breakfast', 'dress', 'school'];

function useSteps() {
  const [steps, setSteps] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(v)) setSteps(v.filter((x) => byId[x])); } catch {}
    setReady(true);
  }, []);
  const save = (s: string[]) => { setSteps(s); localStorage.setItem(KEY, JSON.stringify(s)); };
  return { steps, save, ready };
}

export function ScheduleBuilder() {
  const t = useTranslations('schedule');
  const aac = useTranslations('aac');
  const lang = useLocale() as Lang;
  const [gender, setGender] = useGender();
  const { steps, save } = useSteps();
  const L = (id: string) => wordLabel(byId[id], lang, gender);
  const move = (i: number, d: number) => {
    const s = [...steps]; const j = i + d; if (j < 0 || j >= s.length) return;
    [s[i], s[j]] = [s[j], s[i]]; save(s);
  };
  return (
    <div>
      <div className="aac-tools panel" style={{ marginBottom: 20 }}>
        <div className="seg" role="group" aria-label={aac('childGender')}>
          <span className="seg-label">{aac('childGender')}</span>
          <button type="button" className={gender === 'boy' ? 'on' : ''} aria-pressed={gender === 'boy'} onClick={() => setGender('boy')}>
            <span aria-hidden>👦</span> {aac('boy')}
          </button>
          <button type="button" className={gender === 'girl' ? 'on' : ''} aria-pressed={gender === 'girl'} onClick={() => setGender('girl')}>
            <span aria-hidden>👧</span> {aac('girl')}
          </button>
        </div>
      </div>

      <div className="two-col">
        <section className="panel">
          <h2>{t('library')}</h2>
          <div className="cards small">
            {lib.map((w) => (
              <button key={w.id} type="button" className={'aac-card ' + w.color} onClick={() => { save([...steps, w.id]); void speakWord(w.id, wordSpeechText(w, lang, gender), lang, gender, isGenderedWord(w)); }}>
                <span className="sym" aria-hidden>{w.symbol}</span><span className="lbl">{L(w.id)}</span>
              </button>
            ))}
          </div>
        </section>
        <section className="panel">
          <h2>{t('mine')}</h2>
          {steps.length === 0 ? <p className="muted">{t('empty')}</p> : (
            <ol className="steps">
              {steps.map((id, i) => (
                <li key={i} className="step-row">
                  <span className="num">{i + 1}</span>
                  <span className="sym" aria-hidden>{byId[id].symbol}</span>
                  <b>{L(id)}</b>
                  <span className="row-actions">
                    <button type="button" className="icon-btn" aria-label={t('up')} onClick={() => move(i, -1)} disabled={i === 0}>↑</button>
                    <button type="button" className="icon-btn" aria-label={t('down')} onClick={() => move(i, 1)} disabled={i === steps.length - 1}>↓</button>
                    <button type="button" className="icon-btn" aria-label={t('remove')} onClick={() => save(steps.filter((_, k) => k !== i))}>✕</button>
                  </span>
                </li>
              ))}
            </ol>
          )}
          <div className="row gap">
            <Link href="/app/schedules/play" className={'btn' + (steps.length ? '' : ' disabled')} aria-disabled={!steps.length}>▶ {t('play')}</Link>
            <button type="button" className="btn ghost" onClick={() => save(SAMPLE)}>{t('sample')}</button>
            <button type="button" className="btn ghost" onClick={() => save([])}>{t('reset')}</button>
          </div>
        </section>
      </div>
    </div>
  );
}

export function ChildPlay() {
  const t = useTranslations('play');
  const lang = useLocale() as Lang;
  const [gender] = useGender();
  const { steps, ready } = useSteps();
  const [i, setI] = useState(0);
  const finished = steps.length > 0 && i >= steps.length;
  useEffect(() => () => stopSpeech(), []);
  useEffect(() => {
    if (!ready || !steps.length) return;
    if (finished) void speakWord('done', wordSpeechText(byId.done, lang, gender), lang, gender, isGenderedWord(byId.done));
    else void speakWord(steps[i], wordSpeechText(byId[steps[i]], lang, gender), lang, gender, isGenderedWord(byId[steps[i]]));
  }, [i, ready, finished, gender]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!ready) return null;
  if (!steps.length) return (
    <div className="panel center"><p>{t('none')}</p><Link className="btn" href="/app/schedules">{t('build')}</Link></div>
  );
  if (finished) return (
    <div className="play">
      <div className="play-card mint"><div className="big-sym" aria-hidden>🎉</div><h2>{lang === 'ar' ? wordLabel(byId.done, lang, gender) : t('finished')}</h2></div>
      <div className="row gap center"><button type="button" className="btn" onClick={() => setI(0)}>{t('again')}</button><Link href="/app/schedules" className="btn ghost">{t('exit')}</Link></div>
    </div>
  );
  const w = byId[steps[i]];
  return (
    <div className="play">
      <p className="muted center">{t('step', { n: i + 1, total: steps.length })}</p>
      <div className="dots" aria-hidden>{steps.map((_, k) => <span key={k} className={k < i ? 'd done' : k === i ? 'd now' : 'd'} />)}</div>
      <button type="button" className={'play-card ' + w.color} onClick={() => speakWord(w.id, wordSpeechText(w, lang, gender), lang, gender, isGenderedWord(w))} aria-label={t('hear')}>
        <div className="big-sym" aria-hidden>{w.symbol}</div>
        <h2>{wordLabel(w, lang, gender)}</h2>
        <span className="muted">🔊 {t('hear')}</span>
      </button>
      <div className="row gap center">
        <button type="button" className="btn big" onClick={() => setI(i + 1)}>✓ {t('done')}</button>
        <Link href="/app/schedules" className="btn ghost">{t('exit')}</Link>
      </div>
    </div>
  );
}
