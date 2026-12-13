'use client';
import { useCallback, useEffect, useState } from 'react';

export type Gender = 'boy' | 'girl';

const KEY = 'ah.gender';
const EVENT = 'ah:gender';

function readStoredGender(): Gender {
  if (typeof window === 'undefined') return 'boy';
  try {
    return localStorage.getItem(KEY) === 'girl' ? 'girl' : 'boy';
  } catch {
    return 'boy';
  }
}

export function useGender(): [Gender, (g: Gender) => void] {
  const [gender, setGenderState] = useState<Gender>('boy');

  useEffect(() => {
    setGenderState(readStoredGender());
    const onCustom = (e: Event) => {
      const next = (e as CustomEvent<Gender>).detail;
      if (next === 'boy' || next === 'girl') setGenderState(next);
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) setGenderState(readStoredGender());
    };
    window.addEventListener(EVENT, onCustom);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(EVENT, onCustom);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const setGender = useCallback((next: Gender) => {
    setGenderState(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {}
    window.dispatchEvent(new CustomEvent<Gender>(EVENT, { detail: next }));
  }, []);

  return [gender, setGender];
}
