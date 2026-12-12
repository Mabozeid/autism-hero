// AAC vocabulary. `id` is also the audio file name: public/audio/{ar|en}/{id}.mp3
// Symbols are emoji placeholders. Replace with licensed picture-communication symbols (e.g. ARASAAC) later.
export type Word = { id: string; symbol: string; ar: string; en: string; cat: string; color: string };

const W = (cat: string, color: string, rows: [string, string, string, string][]): Word[] =>
  rows.map(([id, symbol, ar, en]) => ({ id, symbol, ar, en, cat, color }));

export const categories = [
  { id: 'needs', symbol: '🙋', ar: 'احتياجاتي', en: 'My needs', color: 'sky' },
  { id: 'feelings', symbol: '🙂', ar: 'مشاعري', en: 'Feelings', color: 'lav' },
  { id: 'animals', symbol: '🐶', ar: 'حيوانات', en: 'Animals', color: 'mint' },
  { id: 'food', symbol: '🍎', ar: 'أكل وشرب', en: 'Food and drink', color: 'yellow' },
  { id: 'actions', symbol: '🏃', ar: 'حاجات بعملها', en: 'Things I do', color: 'sky' }
] as const;

export const words: Word[] = [
  ...W('needs', 'sky', [
    ['want', '🫴', 'عايز', 'I want'],
    ['more', '➕', 'كمان', 'more'],
    ['stop', '✋', 'كفاية', 'stop'],
    ['help', '🆘', 'ساعدني', 'help me'],
    ['yes', '✅', 'أيوه', 'yes'],
    ['no', '❌', 'لأ', 'no'],
    ['toilet', '🚽', 'الحمّام', 'toilet'],
    ['break', '🛋️', 'عايز استراحة', 'I need a break']
  ]),
  ...W('feelings', 'lav', [
    ['happy', '😀', 'مبسوط', 'happy'],
    ['sad', '😢', 'زعلان', 'sad'],
    ['angry', '😠', 'متضايق', 'angry'],
    ['tired', '😴', 'تعبان', 'tired'],
    ['scared', '😨', 'خايف', 'scared'],
    ['love', '❤️', 'بحبك', 'I love you']
  ]),
  ...W('animals', 'mint', [
    ['dog', '🐶', 'كلب', 'dog'],
    ['cat', '🐱', 'قطة', 'cat'],
    ['cow', '🐮', 'بقرة', 'cow'],
    ['sheep', '🐑', 'خروف', 'sheep'],
    ['bird', '🐦', 'عصفورة', 'bird'],
    ['horse', '🐴', 'حصان', 'horse'],
    ['duck', '🦆', 'بطة', 'duck'],
    ['fish', '🐟', 'سمكة', 'fish']
  ]),
  ...W('food', 'yellow', [
    ['water', '💧', 'مياه', 'water'],
    ['milk', '🥛', 'لبن', 'milk'],
    ['juice', '🧃', 'عصير', 'juice'],
    ['bread', '🍞', 'عيش', 'bread'],
    ['apple', '🍎', 'تفاحة', 'apple'],
    ['banana', '🍌', 'موزة', 'banana'],
    ['rice', '🍚', 'رز', 'rice'],
    ['egg', '🥚', 'بيضة', 'egg']
  ]),
  ...W('actions', 'sky', [
    ['play', '🧸', 'ألعب', 'play'],
    ['eat', '🍽️', 'آكل', 'eat'],
    ['drink', '🥤', 'أشرب', 'drink'],
    ['sleep', '🛏️', 'أنام', 'sleep'],
    ['wash', '🧼', 'أغسل إيدي', 'wash my hands'],
    ['go', '🚶', 'نروح', 'go'],
    ['sit', '🪑', 'أقعد', 'sit down'],
    ['read', '📖', 'أقرأ', 'read']
  ]),
  ...W('routine', 'sky', [
    ['wake', '☀️', 'أصحى', 'wake up'],
    ['teeth', '🪥', 'أغسل سناني', 'brush my teeth'],
    ['breakfast', '🥣', 'الفطار', 'breakfast'],
    ['dress', '👕', 'ألبس هدومي', 'get dressed'],
    ['school', '🎒', 'المدرسة', 'school'],
    ['homework', '✏️', 'الواجب', 'homework'],
    ['lunch', '🍲', 'الغدا', 'lunch'],
    ['bath', '🛁', 'الاستحمام', 'bath time'],
    ['dinner', '🍛', 'العشا', 'dinner'],
    ['bed', '🌙', 'وقت النوم', 'bedtime']
  ]),
  ...W('praise', 'mint', [
    ['done', '🎉', 'برافو، خلصنا', 'well done, all done'],
    ['tryagain', '🔁', 'جرّب تاني', 'try again']
  ])
];
