// Vertical 9:16 theme. Same palette and curves as the landscape film, re-scaled for 1080x1920
// so a viewer holds the whole frame in one hand and reads the caption without squinting.

export const V = {
  width: 1080,
  height: 1920,
  fps: 30,
  margin: 90,
  safeWidth: 900,
  titleTop: 210,
  captionTop: 1560,
  sizes: {hero: 104, headline: 84, sub: 52, body: 42, label: 30, number: 132},
} as const;

export type VProps = {
  topic: string;
  scene1: {line: string; punch: string; sub: string};
  scene2: {title: string; items: [string, string, string]; totalA: number; totalB: number; labelA: string; labelB: string; badge: string};
  def: {word: string; line: string};
  scene3: {title: string; unit: string; source: string; points: {year: string; v: number}[], max: number};
  scene4: {title: string; cards: {title: string; body: string}[]};
  scene5: {title: string; label: string; from: number; to: number; line: string};
  scene6: {title: string; shieldLabels: [string, string, string]; disclaimer: string};
  scene7: {setup: string; punch: string; punchWord: string; tail: string};
  scene8: {channel: string; cta: string};
  audio: {s1: string; s2: string; s3: string; s4: string; s5: string; s6: string; s7: string; s8: string; s9: string};
};

export const GULF_INFLATION: VProps = {
  topic: 'inflation',
  scene1: {line: 'الفلوس اللي بجيبك', punch: 'كانت تجيب أكثر', sub: 'ليش صار كذا؟'},
  scene2: {
    title: 'نفس السلّة… بس أغلى',
    items: ['خبز', 'حليب', 'رز'],
    totalA: 89,
    totalB: 128,
    labelA: 'الحين',
    labelB: 'بعد سنة',
    badge: 'مثال توضيحي',
  },
  def: {word: 'تضخّم', line: 'الأسعار ترتفع… وفلوسك تشتري أقل'},
  scene3: {
    title: 'التضخّم في مصر',
    unit: 'نسبة التغيّر السنوي %',
    source: 'المصدر: البنك الدولي — FP.CPI.TOTL.ZG (مصر)',
    max: 40,
    points: [
      {year: '2022', v: 13.9},
      {year: '2023', v: 33.9},
      {year: '2024', v: 28.3},
      {year: '2025', v: 14.1},
    ],
  },
  scene4: {
    title: 'ليش يصير كذا؟',
    cards: [
      {title: 'غلاء المستوردات', body: 'الدولار لما يغلى، البضاعة الجاية من برا تغلى معه'},
      {title: 'طلب أكبر من المعروض', body: 'فلوس أكثر تلحق سلع أقل، والأسعار ترتفع'},
      {title: 'توقّعات الناس', body: 'لما الكل يتوقّع غلا، يشتري بدري، فيغلى فعلاً'},
    ],
  },
  scene5: {title: 'فلوسك تشتري أقل', label: 'القوة الشرائية', from: 100, to: 62, line: 'نفس الفلوس… بس اللي تجيبه أقل'},
  scene6: {
    title: 'الناس تحمي تعبها',
    shieldLabels: ['أصول', 'مهارات', 'عادات صرف'],
    disclaimer: 'معلومات عامة وليست نصيحة استثمارية',
  },
  scene7: {
    setup: 'التضخّم مو رقم في الأخبار',
    punch: 'هو فلوسك تشتري',
    punchWord: 'أقل',
    tail: 'كل سنة',
  },
  scene8: {channel: 'علي الحامد', cta: 'اشترك وفعّل الجرس'},
  audio: {s1: 'audio/v1.wav', s2: 'audio/v2.wav', s3: 'audio/v3.wav', s4: 'audio/v4.wav', s5: 'audio/v5.wav', s6: 'audio/v6.wav', s7: 'audio/v7.wav', s8: 'audio/v8.wav', s9: 'audio/v9.wav'},
};
