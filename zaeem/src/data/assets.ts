export type AtmosphereAsset = {
  id: string;
  slug: string;
  label: string;
  alt: string;
  available: boolean;
  source: 'licensed' | 'ai-demo';
  objectPosition: string;
  prompt: string;
};

export const IMAGE_WIDTHS = [480, 768, 1200, 1920] as const;

export const dishAssetAvailability: Record<string, boolean> = {
  'chatti-choru': true,
  'kerala-biriyani-chicken': true,
  'kerala-biriyani-mutton': true,
  'al-faham-chicken': true,
  'ghee-rice-chicken': true,
  'chicken-curry-parotta': true,
  'shawarma': true,
  'pallikettu': true, // designed placeholder SVG
  'appam-kolichedi': true, // designed placeholder SVG
};

/**
 * Per-image object-position so the dish sits centered across both 4:5 mobile/card
 * crops and 3:2 desktop chapter crops.
 */
export const dishObjectPositions: Record<string, string> = {
  'chatti-choru': '50% 50%',
  'kerala-biriyani-chicken': '50% 50%',
  'kerala-biriyani-mutton': '50% 50%',
  'al-faham-chicken': '50% 54%',
  'ghee-rice-chicken': '50% 50%',
  'chicken-curry-parotta': '48% 52%',
  'shawarma': '50% 54%',
  'pallikettu': '50% 54%',
  'appam-kolichedi': '50% 52%',
};

export const heroAsset = {
  id: 'hero-signature',
  slug: 'hero-signature',
  label: 'Hero — Signature Dish (Negative Space Left)',
  alt: 'Signature Kerala chicken biriyani in a brass vessel on dark wood with negative space on the left',
  available: true,
  source: 'ai-demo' as const,
  mobileSrc: '/images/hero/hero-signature-768.webp',
  desktopSrc: '/images/hero/hero-signature-1920.webp',
  mobileObjectPosition: '74% 50%',
  desktopObjectPosition: '50% 50%',
  prompt:
    'Professional editorial food photograph of Kerala Malabar chicken biriyani made with fragrant short-grain rice in a hammered brass vessel resting on dark aged wood, positioned on the right half of the frame with generous clean dark wood negative space on the left side for headline text overlay, overhead slightly angled view, soft directional window light from the left, gentle shadows, warm natural colour grade, shallow depth of field, delicate steam rising, props: folded banana leaf edge and small steel bowl of raita near the vessel, photorealistic, no text, no logos, no hands, 16:9 ratio.',
};

export const atmosphereAssets: AtmosphereAsset[] = [
  {
    id: 'atm-01',
    slug: 'banana-leaf',
    label: 'Banana Leaf',
    alt: 'Fresh green banana leaf surface with fine water droplets in warm side light on dark wood',
    available: true,
    source: 'ai-demo',
    objectPosition: '50% 50%',
    prompt:
      'Close editorial photograph of a fresh vibrant green banana leaf surface with subtle natural veins and fine water droplets on dark wood, soft directional window light from the left, shallow depth of field, warm natural colour grade, photorealistic, no text, no hands, 4:5 ratio.',
  },
  {
    id: 'atm-02',
    slug: 'charcoal-grill',
    label: 'Charcoal Grill',
    alt: 'Glowing wood charcoal embers beneath a dark iron grill grate with thin rising smoke',
    available: true,
    source: 'ai-demo',
    objectPosition: '50% 45%',
    prompt:
      'Moody close editorial photograph of glowing orange-red natural wood charcoal embers beneath a dark iron grill grate with thin wispy smoke rising, dark background, warm dramatic light, shallow depth of field, photorealistic, no text, no hands, no food, 4:5 ratio.',
  },
  {
    id: 'atm-03',
    slug: 'spices',
    label: 'Whole Malabar Spices',
    alt: 'Black peppercorns, green cardamom, cinnamon bark, dried red chillies, and cloves on rough dark stone beside a brass bowl',
    available: true,
    source: 'ai-demo',
    objectPosition: '50% 50%',
    prompt:
      'Editorial still-life photograph of whole Malabar spices — black peppercorns, green cardamom pods, cinnamon bark, dried red chillies, cloves — resting naturally on rough dark stone beside a small brass bowl, soft directional window light from the left, warm natural colour grade, shallow depth of field, photorealistic, no text, no hands, 4:5 ratio.',
  },
  {
    id: 'atm-04',
    slug: 'clay-chatti',
    label: 'Clay Chatti',
    alt: 'Seasoned dark terracotta Kerala clay chatti pot resting on dark wood and rough stone',
    available: true,
    source: 'ai-demo',
    objectPosition: '50% 52%',
    prompt:
      'Editorial photograph of an empty seasoned dark terracotta Kerala clay chatti pot resting on dark wood and rough stone, soft directional window light from the left, gentle shadows, warm natural colour grade, shallow depth of field, photorealistic, no text, no hands, 4:5 ratio.',
  },
];
