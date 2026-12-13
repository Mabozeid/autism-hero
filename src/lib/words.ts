import type { Gender } from './gender';

// AAC vocabulary in natural Egyptian Arabic (boy/girl forms) and English.
// `id` is also the audio file name:
//   public/audio/ar/{boy|girl}/{id}.mp3  (Egyptian Arabic male/female neural voices)
//   public/audio/en/{id}.mp3             (English)
export type Word = {
  id: string;
  symbol: string;
  ar: string;
  arGirl?: string;
  speakAr?: string;
  speakArGirl?: string;
  en: string;
  cat: string;
  color: string;
};

type WordRow = [
  id: string,
  symbol: string,
  ar: string,
  en: string,
  extras?: { arGirl?: string; speakAr?: string; speakArGirl?: string }
];

const W = (cat: string, color: string, rows: WordRow[]): Word[] =>
  rows.map(([id, symbol, ar, en, extras]) => ({
    id,
    symbol,
    ar,
    en,
    cat,
    color,
    ...extras
  }));

export const categories = [
  { id: 'needs', symbol: '🙋', ar: 'احتياجاتي', en: 'My needs', color: 'sky' },
  { id: 'feelings', symbol: '🙂', ar: 'مشاعري', en: 'Feelings', color: 'lav' },
  { id: 'animals', symbol: '🐶', ar: 'حيوانات', en: 'Animals', color: 'mint' },
  { id: 'food', symbol: '🍎', ar: 'أكل وشرب', en: 'Food & drink', color: 'yellow' },
  { id: 'actions', symbol: '🏃', ar: 'حاجات بعملها', en: 'Things I do', color: 'sky' }
] as const;

export const words: Word[] = [
  ...W('needs', 'sky', [
    ['want', '🫴', 'عايز', 'I want', { arGirl: 'عايزة', speakAr: 'عَايِز', speakArGirl: 'عَايْزَة' }],
    ['more', '➕', 'كمان', 'more', { speakAr: 'كَمَان' }],
    ['stop', '✋', 'كفاية', 'stop', { speakAr: 'كِفَايَة' }],
    ['help', '🆘', 'ساعدني', 'help me', { speakAr: 'سَاعِدْنِي' }],
    ['yes', '✅', 'أيوه', 'yes', { speakAr: 'أَيْوَه' }],
    ['no', '❌', 'لأ', 'no', { speakAr: 'لَأ' }],
    ['toilet', '🚽', 'الحمّام', 'toilet', { speakAr: 'الحَمَّام' }],
    ['break', '🛋️', 'عايز أرتاح', 'I need a break', { arGirl: 'عايزة أرتاح', speakAr: 'عَايِز أَرْتَاح', speakArGirl: 'عَايْزَة أَرْتَاح' }]
  ]),
  ...W('feelings', 'lav', [
    ['happy', '😀', 'مبسوط', 'happy', { arGirl: 'مبسوطة', speakAr: 'مَبْسُوط', speakArGirl: 'مَبْسُوطَة' }],
    ['sad', '😢', 'زعلان', 'sad', { arGirl: 'زعلانة', speakAr: 'زَعْلَان', speakArGirl: 'زَعْلَانَة' }],
    ['angry', '😠', 'متضايق', 'angry', { arGirl: 'متضايقة', speakAr: 'مِتْضَايِق', speakArGirl: 'مِتْضَايْقَة' }],
    ['tired', '😴', 'تعبان', 'tired', { arGirl: 'تعبانة', speakAr: 'تَعْبَان', speakArGirl: 'تَعْبَانَة' }],
    ['scared', '😨', 'خايف', 'scared', { arGirl: 'خايفة', speakAr: 'خَايِف', speakArGirl: 'خَايْفَة' }],
    ['love', '❤️', 'بحبك', 'I love you', { speakAr: 'بَحِبَّك' }]
  ]),
  ...W('animals', 'mint', [
    ['dog', '🐶', 'كلب', 'dog', { speakAr: 'كَلْب' }],
    ['cat', '🐱', 'قطة', 'cat', { speakAr: 'قُطَّة' }],
    ['cow', '🐮', 'بقرة', 'cow', { speakAr: 'بَقَرَة' }],
    ['sheep', '🐑', 'خروف', 'sheep', { speakAr: 'خَرُوف' }],
    ['bird', '🐦', 'عصفورة', 'bird', { speakAr: 'عَصْفُورَة' }],
    ['horse', '🐴', 'حصان', 'horse', { speakAr: 'حُصَان' }],
    ['duck', '🦆', 'بطة', 'duck', { speakAr: 'بَطَّة' }],
    ['fish', '🐟', 'سمكة', 'fish', { speakAr: 'سَمَكَة' }]
  ]),
  ...W('food', 'yellow', [
    ['water', '💧', 'مية', 'water', { speakAr: 'مَيَّة' }],
    ['milk', '🥛', 'لبن', 'milk', { speakAr: 'لَبَن' }],
    ['juice', '🧃', 'عصير', 'juice', { speakAr: 'عَصِير' }],
    ['bread', '🍞', 'عيش', 'bread', { speakAr: 'عِيش' }],
    ['apple', '🍎', 'تفاحة', 'apple', { speakAr: 'تُفَّاحَة' }],
    ['banana', '🍌', 'موزة', 'banana', { speakAr: 'مُوزَة' }],
    ['rice', '🍚', 'رز', 'rice', { speakAr: 'رُز' }],
    ['egg', '🥚', 'بيضة', 'egg', { speakAr: 'بِيضَة' }]
  ]),
  ...W('actions', 'sky', [
    ['play', '🧸', 'ألعب', 'play', { speakAr: 'أَلْعَب' }],
    ['eat', '🍽️', 'آكل', 'eat', { speakAr: 'آكُل' }],
    ['drink', '🥤', 'أشرب', 'drink', { speakAr: 'أَشْرَب' }],
    ['sleep', '🛏️', 'أنام', 'sleep', { speakAr: 'أَنَام' }],
    ['wash', '🧼', 'أغسل إيدي', 'wash my hands', { speakAr: 'أَغْسِل إِيدِي' }],
    ['go', '🚶', 'نروح', 'go', { speakAr: 'نِرُوح' }],
    ['sit', '🪑', 'أقعد', 'sit down', { speakAr: 'أَقْعُد' }],
    ['read', '📖', 'أقرا', 'read', { speakAr: 'أَقْرَا' }]
  ]),
  ...W('routine', 'sky', [
    ['wake', '☀️', 'أصحى', 'wake up', { speakAr: 'أَصْحَى' }],
    ['teeth', '🪥', 'أغسل سناني', 'brush my teeth', { speakAr: 'أَغْسِل سِنَانِي' }],
    ['breakfast', '🥣', 'الفطار', 'breakfast', { speakAr: 'الفِطَار' }],
    ['dress', '👕', 'ألبس هدومي', 'get dressed', { speakAr: 'أَلْبِس هُدُومِي' }],
    ['school', '🎒', 'المدرسة', 'school', { speakAr: 'المَدْرَسَة' }],
    ['homework', '✏️', 'الواجب', 'homework', { speakAr: 'الوَاجِب' }],
    ['lunch', '🍲', 'الغدا', 'lunch', { speakAr: 'الغَدَا' }],
    ['bath', '🛁', 'أستحمى', 'bath time', { speakAr: 'أَسْتَحَمَّى' }],
    ['dinner', '🍛', 'العشا', 'dinner', { speakAr: 'العَشَا' }],
    ['bed', '🌙', 'وقت النوم', 'bedtime', { speakAr: 'وَقْت النُّوم' }]
  ]),
  ...W('praise', 'mint', [
    ['done', '🎉', 'برافو عليك، خلصنا', 'well done, all done', { arGirl: 'برافو عليكي، خلصنا', speakAr: 'بْرَافُو عَلِيك، خَلَّصْنَا', speakArGirl: 'بْرَافُو عَلِيكِي، خَلَّصْنَا' }],
    ['tryagain', '🔁', 'جرّب تاني', 'try again', { arGirl: 'جرّبي تاني', speakAr: 'جَرَّب تَانِي', speakArGirl: 'جَرَّبِي تَانِي' }]
  ])
];

export function wordLabel(w: Word, lang: 'ar' | 'en', gender: Gender = 'boy'): string {
  if (lang === 'en') return w.en;
  return gender === 'girl' && w.arGirl ? w.arGirl : w.ar;
}

export function wordSpeechText(w: Word, lang: 'ar' | 'en', gender: Gender = 'boy'): string {
  if (lang === 'en') return w.en;
  if (gender === 'girl') return w.speakArGirl ?? w.arGirl ?? w.speakAr ?? w.ar;
  return w.speakAr ?? w.ar;
}

export function isGenderedWord(w: Word): boolean {
  return Boolean(w.arGirl);
}
