'use client';
import type { Gender } from './gender';

// Plays the recorded word:
// - Arabic (Egyptian): /audio/ar/{boy|girl}/{id}.mp3 (falls back to /audio/ar/{id}.mp3 only for non-gendered words)
// - English: /audio/en/{id}.mp3
// If a recording is missing or blocked, falls back to the browser's Egyptian Arabic (ar-EG) or English speech synthesis.
export type Lang = 'ar' | 'en';

export type SpeakItem = {
  id: string | null;
  text: string;
  gendered?: boolean;
};

let current: HTMLAudioElement | null = null;
let token = 0;

export function stopSpeech() {
  token++;
  if (current) {
    current.pause();
    current = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function pickVoice(lang: Lang, gender: Gender): SpeechSynthesisVoice | undefined {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return undefined;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return undefined;

  if (lang === 'ar') {
    const egVoices = voices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('ar-eg'));
    const arVoices = egVoices.length ? egVoices : voices.filter((v) => v.lang.toLowerCase().startsWith('ar'));
    const femaleHints = ['salma', 'hoda', 'laila', 'mariam', 'zahra', 'female'];
    const maleHints = ['shakir', 'tarik', 'naayf', 'hamed', 'maged', 'male'];
    const hints = gender === 'girl' ? femaleHints : maleHints;
    const match = arVoices.find((v) => hints.some((h) => v.name.toLowerCase().includes(h)));
    return match ?? arVoices[0];
  }

  const enVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const femaleHints = ['jenny', 'aria', 'samantha', 'zira', 'female'];
  const maleHints = ['andrew', 'guy', 'david', 'alex', 'male'];
  const hints = gender === 'girl' ? femaleHints : maleHints;
  const match = enVoices.find((v) => hints.some((h) => v.name.toLowerCase().includes(h)));
  return match ?? enVoices[0];
}

function synth(text: string, lang: Lang, gender: Gender): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'ar' ? 'ar-EG' : 'en-US';
    u.rate = 0.92;
    u.pitch = gender === 'girl' ? 1.06 : 0.96;
    const v = pickVoice(lang, gender);
    if (v) u.voice = v;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.speechSynthesis.speak(u);
  });
}

function playUrl(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    const a = new Audio(url);
    current = a;
    a.onended = () => resolve(true);
    a.onerror = () => resolve(false);
    a.play().catch(() => resolve(false));
  });
}

// Legacy recordings in public/audio/ar/<id>.mp3 that used old MSA phrasing before Egyptian updates.
const OUTDATED_LEGACY_AR = new Set(['water', 'bath', 'read']);

async function play(item: SpeakItem, lang: Lang, gender: Gender): Promise<void> {
  const { id, text, gendered } = item;
  if (!id) {
    await synth(text, lang, gender);
    return;
  }

  const skipLegacyAr = gendered || OUTDATED_LEGACY_AR.has(id);
  const candidates =
    lang === 'ar'
      ? skipLegacyAr
        ? [`/audio/ar/${gender}/${id}.mp3`]
        : [`/audio/ar/${gender}/${id}.mp3`, `/audio/ar/${id}.mp3`]
      : [`/audio/en/${id}.mp3`];

  for (const url of candidates) {
    const ok = await playUrl(url);
    if (ok) return;
  }

  await synth(text, lang, gender);
}

export async function speakWord(
  id: string | null,
  text: string,
  lang: Lang,
  gender: Gender = 'boy',
  gendered = false
) {
  stopSpeech();
  await play({ id, text, gendered }, lang, gender);
}

export async function speakSequence(items: SpeakItem[], lang: Lang, gender: Gender = 'boy') {
  stopSpeech();
  const mine = token;
  for (const it of items) {
    if (mine !== token) return;
    await play(it, lang, gender);
  }
}
