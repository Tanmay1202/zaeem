export type MalayalamStringStatus = 'draft' | 'approved';

export type MalayalamStringEntry = {
  text: string | null;
  transliteration?: string;
  englishGloss?: string;
  status: MalayalamStringStatus;
  ownerConfirmNote?: string;
};

export const stringsMl = {
  logo: {
    text: 'സഈം',
    status: 'approved' as MalayalamStringStatus,
    ownerConfirmNote: 'Owner approved using Zaeem Malayalam title. Standard spelling wired — verify against physical signboard glyph (e.g. സയീം) if applicable.',
  },
  heroTagline: {
    text: 'വയറും മനസ്സും നിറയും',
    transliteration: 'vayarum manassum nirayum',
    englishGloss: 'Your stomach and your heart, both full.',
    status: 'approved' as MalayalamStringStatus,
  },
  badgeFresh: {
    text: 'ചൂടോടെ',
    transliteration: 'choodode',
    englishGloss: 'Piping hot.',
    status: 'approved' as MalayalamStringStatus,
  },
  storyEyebrow: {
    text: 'നമ്മുടെ കഥ',
    transliteration: 'nammude katha',
    englishGloss: 'Our story.',
    status: 'approved' as MalayalamStringStatus,
  },
  dishes: {
    'al-faham-chicken': {
      text: 'അൽഫാം ചിക്കൻ',
      englishGloss: 'Al-Faham Chicken',
      status: 'approved' as MalayalamStringStatus,
    },
    'chicken-curry-parotta': {
      text: 'ചിക്കൻ കറി & പൊറോട്ട',
      englishGloss: 'Chicken Curry Parotta',
      status: 'approved' as MalayalamStringStatus,
    },
    'ghee-rice-chicken': {
      text: 'നെയ്ച്ചോറ് & ചിക്കൻ',
      englishGloss: 'Ghee Rice Chicken',
      status: 'approved' as MalayalamStringStatus,
    },
    'chatti-choru': {
      text: 'ചട്ടിച്ചോറ്',
      englishGloss: 'Chatti Choru',
      status: 'approved' as MalayalamStringStatus,
    },
    'kerala-biriyani-chicken': {
      text: 'കോഴി ബിരിയാണി',
      englishGloss: 'Kerala Biriyani — Chicken',
      status: 'approved' as MalayalamStringStatus,
    },
    'kerala-biriyani-mutton': {
      text: 'മട്ടൻ ബിരിയാണി',
      englishGloss: 'Kerala Biriyani — Mutton',
      status: 'approved' as MalayalamStringStatus,
    },
    'shawarma': {
      text: 'ഷവർമ',
      englishGloss: 'Shawarma',
      status: 'approved' as MalayalamStringStatus,
    },
    'pallikettu': {
      text: 'പള്ളിക്കെട്ട്',
      englishGloss: 'Pallikettu',
      status: 'approved' as MalayalamStringStatus,
      ownerConfirmNote: 'Owner approved Malayalam dish spelling.',
    },
    'appam-pollichathu': {
      text: 'അപ്പം പൊള്ളിച്ചത്',
      englishGloss: 'Appam Pollichathu',
      status: 'approved' as MalayalamStringStatus,
      ownerConfirmNote: 'Owner approved Malayalam dish spelling.',
    },
  },
} as const;
