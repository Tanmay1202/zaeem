import { stringsMl } from './strings-ml';

export type Dish = {
  id: string;
  slug: string;
  name: string;
  nameMl?: string; // OWNER-CONFIRM
  category: 'rice' | 'grill' | 'breads-curries' | 'meals' | 'rolls';
  description: string;
  tags: ('signature' | 'spicy' | 'bestseller')[];
  variants: { label: string; price: number | null }[]; // e.g. Quarter / Half / Full
  image: { src: string; alt: string; source: 'zaeem' | 'ai-demo' | 'licensed' };
  status: 'verified' | 'needs-owner-confirmation';
};

export const menuDishes: Dish[] = [
  {
    id: '01',
    slug: 'chatti-choru',
    name: 'Chatti Choru',
    nameMl: stringsMl.dishes['chatti-choru'].text ?? undefined,
    category: 'meals',
    description:
      'Steaming rice served inside a seasoned clay chatti alongside a comforting spread of warm accompaniments, packed in earthen heat.',
    tags: ['signature'],
    variants: [{ label: 'Regular', price: null }],
    image: {
      src: '/images/dishes/chatti-choru-768.webp',
      alt: 'Overhead view of steaming Chatti Choru served in a dark clay pot with sides on banana leaf and dark wood',
      source: 'ai-demo',
    },
    status: 'needs-owner-confirmation',
  },
  {
    id: '02',
    slug: 'kerala-biriyani-chicken',
    name: 'Kerala Biriyani — Chicken',
    nameMl: stringsMl.dishes['kerala-biriyani-chicken'].text ?? undefined,
    category: 'rice',
    description:
      'Fragrant spiced chicken layered beneath steaming aromatic rice in covered pots, carrying warm roasted spice notes through every spoonful.',
    tags: ['signature'],
    variants: [{ label: 'Standard', price: null }],
    image: {
      src: '/images/dishes/kerala-biriyani-chicken-768.webp',
      alt: 'Overhead view of Kerala chicken biriyani in a brass vessel on dark wood with a steel bowl of raita',
      source: 'ai-demo',
    },
    status: 'needs-owner-confirmation',
  },
  {
    id: '03',
    slug: 'kerala-biriyani-mutton',
    name: 'Kerala Biriyani — Mutton',
    nameMl: stringsMl.dishes['kerala-biriyani-mutton'].text ?? undefined,
    category: 'rice',
    description:
      'Tender spiced mutton slow-cooked under steaming aromatic rice in sealed pots, bringing deep comforting warmth and rich savoury aroma.',
    tags: ['signature'],
    variants: [{ label: 'Standard', price: null }],
    image: {
      src: '/images/dishes/kerala-biriyani-mutton-768.webp',
      alt: 'Overhead view of Kerala mutton biriyani in a dark clay chatti on dark stone with folded banana leaf',
      source: 'ai-demo',
    },
    status: 'needs-owner-confirmation',
  },
  {
    id: '04',
    slug: 'al-faham-chicken',
    name: 'Al-Faham Chicken',
    nameMl: stringsMl.dishes['al-faham-chicken'].text ?? undefined,
    category: 'grill',
    description:
      'Arabian-style spiced chicken grilled slowly over glowing charcoal until smoky at the edges and tender inside, served hot.',
    tags: ['signature'],
    variants: [
      { label: 'Quarter', price: null },
      { label: 'Half', price: null },
      { label: 'Full', price: null },
    ],
    image: {
      src: '/images/dishes/al-faham-chicken-768.webp',
      alt: '45-degree view of smoky charcoal-grilled Al-Faham chicken resting on banana leaf over dark rough stone',
      source: 'ai-demo',
    },
    status: 'needs-owner-confirmation',
  },
  {
    id: '05',
    slug: 'ghee-rice-chicken',
    name: 'Ghee Rice Chicken',
    nameMl: stringsMl.dishes['ghee-rice-chicken'].text ?? undefined,
    category: 'rice',
    description:
      'Warm glossy ghee rice served alongside deeply spiced chicken curry, rich and gently fragrant for scooping up every drop.',
    tags: [],
    variants: [{ label: 'Standard', price: null }],
    image: {
      src: '/images/dishes/ghee-rice-chicken-768.webp',
      alt: '45-degree view of steaming ghee rice beside rich spiced chicken curry in earthen bowls on dark wood',
      source: 'ai-demo',
    },
    status: 'needs-owner-confirmation',
  },
  {
    id: '06',
    slug: 'chicken-curry-parotta',
    name: 'Chicken Curry Parotta',
    nameMl: stringsMl.dishes['chicken-curry-parotta'].text ?? undefined,
    category: 'breads-curries',
    description:
      'Flaky layered parotta torn hot off the griddle and paired with thick, warmly spiced chicken curry built for soaking.',
    tags: [],
    variants: [{ label: 'Standard', price: null }],
    image: {
      src: '/images/dishes/chicken-curry-parotta-768.webp',
      alt: '45-degree view of flaky Malabar parotta stacked on off-white linen with a bowl of thick chicken curry',
      source: 'ai-demo',
    },
    status: 'needs-owner-confirmation',
  },
  {
    id: '07',
    slug: 'shawarma',
    name: 'Shawarma',
    nameMl: stringsMl.dishes['shawarma'].text ?? undefined,
    category: 'rolls',
    description:
      'Flame-roasted spiced meat shaved thin off the vertical spit and wrapped warm with toasted edges and creamy richness.',
    tags: [],
    variants: [{ label: 'Roll', price: null }],
    image: {
      src: '/images/dishes/shawarma-768.webp',
      alt: 'Side-on view of toasted wrapped shawarma sliced in half on rough stone with a small steel cup',
      source: 'ai-demo',
    },
    status: 'needs-owner-confirmation',
  },
  {
    id: '08',
    slug: 'pallikettu',
    name: 'Pallikettu',
    nameMl: stringsMl.dishes['pallikettu'].text ?? undefined,
    category: 'meals',
    description:
      'Spiced roasted chicken steamed inside a tied banana leaf parcel and opened hot on the plate with sliced onion and lime.',
    tags: [],
    variants: [{ label: 'OWNER-CONFIRM', price: null }],
    image: {
      src: '/images/dishes/pallikettu-768.webp',
      alt: 'Steaming spiced chicken parcel opened on a folded green banana leaf beside a tied leaf bundle on dark stone',
      source: 'ai-demo',
    },
    status: 'needs-owner-confirmation',
  },
  {
    id: '09',
    slug: 'appam-kolichedi',
    name: 'Appam Kolichedi',
    nameMl: stringsMl.dishes['appam-kolichedi'].text ?? undefined,
    category: 'breads-curries',
    description:
      'Soft lace-edged rice appams plated on a green banana leaf beside a clay bowl of steaming spiced Malabar chicken curry.',
    tags: [],
    variants: [{ label: 'OWNER-CONFIRM', price: null }],
    image: {
      src: '/images/dishes/appam-kolichedi-768.webp',
      alt: 'Lace-edged Malabar appams on a banana leaf served beside a clay bowl of steaming chicken curry on dark stone',
      source: 'ai-demo',
    },
    status: 'needs-owner-confirmation',
  },
];
