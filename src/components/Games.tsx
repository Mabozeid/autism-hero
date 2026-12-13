'use client';
import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useGender } from '@/lib/gender';
import { categories, isGenderedWord, wordLabel, wordSpeechText, words, type Word } from '@/lib/words';
import { speakWord, stopSpeech, type Lang } from '@/lib/speech';

function pick(cat: string): { target: Word; options: Word[] } {
  const pool = words.filter((w) => w.cat === cat);
  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 3);
  return { target: shuffled[Math.floor(Math.random() * shuffled.length)], options: shuffled };
}

export default function Games() {
  const t = useTranslations('games');
  const aac = useTranslations('aac');
  const lang = useLocale() as Lang;
  const [gender, setGender] = useGender();
  const [cat, setCat] = useState('animals');
  const [round, setRound] = useState<{ target: Word; options: Word[] } | null>(null);
  const [state, setState] = useState<'idle' | 'right' | 'wrong'>('idle');
  const [chosen, setChosen] = useState<string | null>(null);
  const L = (w: Word) => wordLabel(w, lang, gender);

  useEffect(() => { setRound(pick(cat)); setState('idle'); setChosen(null); }, [cat]);
  useEffect(() => () => stopSpeech(), []);

  const doneWord = words.find((x) => x.id === 'done')!;
  const tryAgainWord = words.find((x) => x.id === 'tryagain')!;

  const answer = (w: Word) => {
    if (!round) return;
    setChosen(w.id);
    if (w.id === round.target.id) {
      setState('right');
      void speakWord(w.id, wordSpeechText(w, lang, gender), lang, gender, isGenderedWord(w))
        .then(() => speakWord('done', wordSpeechText(doneWord, lang, gender), lang, gender, isGenderedWord(doneWord)));
    } else {
      setState('wrong');
      void speakWord('tryagain', wordSpeechText(tryAgainWord, lang, gender), lang, gender, isGenderedWord(tryAgainWord));
    }
  };
  const next = () => { setRound(pick(cat)); setState('idle'); setChosen(null); };

  return (
    <div>
      <div className="aac-tools panel">
        <div>
          <p className="eyebrow" style={{ marginBottom: 8 }}>{t('pick')}</p>
          <div className="tabs" style={{ marginBottom: 0 }}>
            {categories.filter((c) => ['animals', 'food', 'feelings'].includes(c.id)).map((c) => (
              <button key={c.id} type="button" className={'tab ' + c.color + (cat === c.id ? ' on' : '')} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
                <span aria-hidden>{c.symbol}</span> {c[lang]}
              </button>
            ))}
          </div>
        </div>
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

      {round && (
        <div className="game panel">
          <button type="button" className="btn big" onClick={() => speakWord(round.target.id, wordSpeechText(round.target, lang, gender), lang, gender, isGenderedWord(round.target))}>
            🔊 {t('listen')}
          </button>
          <p className="muted">{t('prompt')}</p>
          <div className="cards">
            {round.options.map((w) => (
              <button key={w.id} type="button" onClick={() => answer(w)} data-word={w.id}
                className={'aac-card ' + w.color + (chosen === w.id ? (state === 'right' ? ' right' : ' wrong') : '')}>
                <span className="sym" aria-hidden>{w.symbol}</span>
                <span className="lbl">{state === 'right' && chosen === w.id ? L(w) : ''}</span>
              </button>
            ))}
          </div>
          <p className={'feedback ' + state} role="status">
            {state === 'right' ? '🎉 ' + (lang === 'ar' ? wordLabel(doneWord, lang, gender) : t('right')) : state === 'wrong' ? wordLabel(tryAgainWord, lang, gender) : '\u00a0'}
          </p>
          <button type="button" className="btn ghost" onClick={next}>{t('round')}</button>
        </div>
      )}
    </div>
  );
}
