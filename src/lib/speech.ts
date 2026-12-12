'use client';
// Plays the recorded word (public/audio/<lang>/<id>.mp3). If the file is missing or blocked,
// falls back to the browser's built-in speech synthesis in the same language.
export type Lang = 'ar' | 'en';

let current: HTMLAudioElement | null = null;
let token = 0;

export function stopSpeech() {
  token++;
  if (current) { current.pause(); current = null; }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
}

function synth(text: string, lang: Lang): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'ar' ? 'ar-EG' : 'en-US';
    const v = window.speechSynthesis.getVoices().find((x) => x.lang.toLowerCase().startsWith(lang));
    if (v) u.voice = v;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.speechSynthesis.speak(u);
  });
}

function play(id: string | null, text: string, lang: Lang): Promise<void> {
  return new Promise((resolve) => {
    if (!id) return synth(text, lang).then(resolve);
    const a = new Audio(`/audio/${lang}/${id}.mp3`);
    current = a;
    a.onended = () => resolve();
    a.onerror = () => synth(text, lang).then(resolve);
    a.play().catch(() => synth(text, lang).then(resolve));
  });
}

export async function speakWord(id: string | null, text: string, lang: Lang) {
  stopSpeech();
  await play(id, text, lang);
}

export async function speakSequence(items: { id: string | null; text: string }[], lang: Lang) {
  stopSpeech();
  const mine = token;
  for (const it of items) {
    if (mine !== token) return;
    await play(it.id, it.text, lang);
  }
}
