'use client';
import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { categories, words, type Word } from '@/lib/words';
import { speakWord, stopSpeech, type Lang } from '@/lib/speech';

function pick(cat: string): { target: Word; options: Word[] } {
  const pool = words.filter((w) => w.cat === cat);
  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 3);
  return { target: shuffled[Math.floor(Math.random() * shuffled.length)], options: shuffled };
}

export default function Games() {
  const t = useTranslations('games');
  const lang = useLocale() as Lang;
  const [cat, setCat] = useState('animals');
  const [round, setRound] = useState<{ target: Word; options: Word[] } | null>(null);
  const [state, setState] = useState<'idle' | 'right' | 'wrong'>('idle');
  const [chosen, setChosen] = useState<string | null>(null);
  const L = (w: Word) => w[lang];

  useEffect(() => { setRound(pick(cat)); setState('idle'); setChosen(null); }, [cat]);
  useEffect(() => () => stopSpeech(), []);

  const answer = (w: Word) => {
    if (!round) return;
    setChosen(w.id);
    if (w.id === round.target.id) {
      setState('right');
      void speakWord(w.id, L(w), lang).then(() => speakWord('done', words.find((x) => x.id === 'done')![lang], lang));
    } else {
      setState('wrong');
      void speakWord('tryagain', words.find((x) => x.id === 'tryagain')![lang], lang);
    }
  };
  const next = () => { setRound(pick(cat)); setState('idle'); setChosen(null); };

  return (
    <div>
      <p className="eyebrow">{t('pick')}</p>
      <div className="tabs">
        {categories.filter((c) => ['animals', 'food', 'feelings'].includes(c.id)).map((c) => (
          <button key={c.id} className={'tab ' + c.color + (cat === c.id ? ' on' : '')} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
            <span aria-hidden>{c.symbol}</span> {c[lang]}
          </button>
        ))}
      </div>
      {round && (
        <div className="game">
          <button className="btn big" onClick={() => speakWord(round.target.id, L(round.target), lang)}>🔊 {t('listen')}</button>
          <p className="muted">{t('prompt')}</p>
          <div className="cards">
            {round.options.map((w) => (
              <button key={w.id} onClick={() => answer(w)} data-word={w.id}
                className={'aac-card ' + w.color + (chosen === w.id ? (state === 'right' ? ' right' : ' wrong') : '')}>
                <span className="sym" aria-hidden>{w.symbol}</span>
                <span className="lbl">{state === 'right' && chosen === w.id ? L(w) : ''}</span>
              </button>
            ))}
          </div>
          <p className={'feedback ' + state} role="status">{state === 'right' ? '🎉 ' + t('right') : state === 'wrong' ? t('wrong') : '\u00a0'}</p>
          <button className="btn ghost" onClick={next}>{t('round')}</button>
        </div>
      )}
    </div>
  );
}
