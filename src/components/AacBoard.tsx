'use client';
import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useGender } from '@/lib/gender';
import { categories, isGenderedWord, wordLabel, wordSpeechText, words, type Word } from '@/lib/words';
import { speakSequence, speakWord, stopSpeech, type Lang } from '@/lib/speech';

export default function AacBoard() {
  const t = useTranslations('aac');
  const locale = useLocale() as Lang;
  const [lang, setLang] = useState<Lang>(locale);
  const [gender, setGender] = useGender();
  const [cat, setCat] = useState<string>('needs');
  const [strip, setStrip] = useState<Word[]>([]);
  const [large, setLarge] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => () => stopSpeech(), []);

  const catLabel = (c: { ar: string; en: string }) => (lang === 'ar' ? c.ar : c.en);
  const label = (w: Word) => wordLabel(w, lang, gender);

  const tap = (w: Word) => {
    setStrip((s) => [...s, w]);
    setActive(w.id);
    setTimeout(() => setActive(null), 450);
    void speakWord(w.id, wordSpeechText(w, lang, gender), lang, gender, isGenderedWord(w));
  };

  const speakAll = () =>
    void speakSequence(
      strip.map((w) => ({
        id: w.id,
        text: wordSpeechText(w, lang, gender),
        gendered: isGenderedWord(w)
      })),
      lang,
      gender
    );

  const list = words.filter((w) => w.cat === cat);

  return (
    <div className="aac" data-lang={lang} data-gender={gender}>
      <div className="aac-tools panel">
        <div className="seg" role="group" aria-label={t('speakIn')}>
          <span className="seg-label">{t('speakIn')}</span>
          <button type="button" className={lang === 'ar' ? 'on' : ''} aria-pressed={lang === 'ar'} onClick={() => setLang('ar')}>
            {t('egyptian')}
          </button>
          <button type="button" className={lang === 'en' ? 'on' : ''} aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
            English
          </button>
        </div>

        <div className="seg" role="group" aria-label={t('childGender')}>
          <span className="seg-label">{t('childGender')}</span>
          <button type="button" className={gender === 'boy' ? 'on' : ''} aria-pressed={gender === 'boy'} onClick={() => setGender('boy')}>
            <span aria-hidden>👦</span> {t('boy')}
          </button>
          <button type="button" className={gender === 'girl' ? 'on' : ''} aria-pressed={gender === 'girl'} onClick={() => setGender('girl')}>
            <span aria-hidden>👧</span> {t('girl')}
          </button>
        </div>

        <label className="check">
          <input type="checkbox" checked={large} onChange={(e) => setLarge(e.target.checked)} />
          <span>{t('large')}</span>
        </label>
      </div>

      <div className="strip" aria-live="polite">
        <div className="strip-words">
          {strip.length === 0 ? (
            <span className="muted">{t('stripEmpty')}</span>
          ) : (
            strip.map((w, i) => (
              <span key={`${w.id}-${i}`} className="chip-word">
                <span aria-hidden>{w.symbol}</span> {label(w)}
              </span>
            ))
          )}
        </div>
        <div className="strip-actions">
          <button type="button" className="btn small" onClick={speakAll} disabled={!strip.length}>
            🔊 {t('speakAll')}
          </button>
          <button type="button" className="btn ghost small" onClick={() => setStrip((s) => s.slice(0, -1))} disabled={!strip.length}>
            {t('undo')}
          </button>
          <button type="button" className="btn ghost small" onClick={() => { stopSpeech(); setStrip([]); }} disabled={!strip.length}>
            {t('clear')}
          </button>
        </div>
      </div>

      <div className="tabs" role="tablist" aria-label={t('category')}>
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={cat === c.id}
            className={'tab ' + c.color + (cat === c.id ? ' on' : '')}
            onClick={() => setCat(c.id)}
          >
            <span aria-hidden>{c.symbol}</span> {catLabel(c)}
          </button>
        ))}
      </div>

      <div className={'cards' + (large ? ' large' : '')}>
        {list.map((w) => (
          <button
            key={w.id}
            type="button"
            className={'aac-card ' + w.color + (active === w.id ? ' pop' : '')}
            onClick={() => tap(w)}
            data-word={w.id}
          >
            <span className="sym" aria-hidden>{w.symbol}</span>
            <span className="lbl">{label(w)}</span>
          </button>
        ))}
      </div>
      <p className="muted small-note aac-footnote">{t('soundNote')} {t('symbols')}</p>
    </div>
  );
}
