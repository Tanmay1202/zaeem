import { Flame, UtensilsCrossed } from 'lucide-react';
import type { Dish } from '../data/menu';
import {
  IMAGE_WIDTHS,
  dishAssetAvailability,
  dishObjectPositions,
} from '../data/assets';

const vesselNotes: Record<string, string> = {
  'chatti-choru': 'Clay chatti · overhead spread',
  'kerala-biriyani-chicken': 'Brass vessel · overhead',
  'kerala-biriyani-mutton': 'Dark clay pot · overhead',
  'al-faham-chicken': 'Charcoal grill · banana leaf · 45°',
  'ghee-rice-chicken': 'Earthen bowls · dark wood · 45°',
  'chicken-curry-parotta': 'Steel plate · off-white linen · 45°',
  'shawarma': 'Toasted wrap · rough stone · side-on',
};

export function DishMedia({
  dish,
  variant = 'chapter',
  dark = false,
  parallax = false,
  priority = false,
}: {
  dish: Dish;
  variant?: 'chapter' | 'card' | 'thumb';
  dark?: boolean;
  parallax?: boolean;
  priority?: boolean;
}) {
  const isSvg = dish.image.src.endsWith('.svg');
  const available = Boolean(dishAssetAvailability[dish.slug]);
  const basePath = `/images/dishes/${dish.slug}`;
  const objectPosition = dishObjectPositions[dish.slug] ?? '50% 50%';

  const frameClass =
    variant === 'chapter'
      ? 'w-full aspect-[4/5] md:aspect-[3/2] arch-mask arch-mask--chapter'
      : variant === 'card'
        ? 'w-full aspect-[4/5] arch-mask'
        : 'w-full aspect-[4/5] rounded-md';

  const borderClass = dark
    ? 'border border-brass/35 bg-charcoal'
    : 'border border-brass/40 bg-rice-card';

  if (isSvg) {
    return (
      <div className={`relative overflow-hidden ${frameClass} ${borderClass}`}>
        <img
          src={dish.image.src}
          alt={dish.image.alt}
          width={800}
          height={1000}
          style={{ objectPosition }}
          className="h-full w-full bg-rice object-contain"
        />
      </div>
    );
  }

  if (available) {
    const avifSrcSet = IMAGE_WIDTHS.map(w => `${basePath}-${w}.avif ${w}w`).join(', ');
    const webpSrcSet = IMAGE_WIDTHS.map(w => `${basePath}-${w}.webp ${w}w`).join(', ');
    const sizes =
      variant === 'chapter'
        ? '(max-width: 768px) 92vw, 45vw'
        : variant === 'card'
          ? '(max-width: 640px) 235px, (max-width: 1024px) 46vw, 360px'
          : '204px';

    return (
      <div className={`relative overflow-hidden ${frameClass} ${borderClass}`}>
        <picture className="block h-full w-full">
          <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
          <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
          <img
            src={dish.image.src}
            alt={dish.image.alt}
            width={768}
            height={variant === 'chapter' ? 512 : 960}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            style={{ objectPosition }}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
              parallax ? 'scale-[1.04]' : ''
            }`}
          />
        </picture>
        {/* Subtle bottom scrim to keep any overlapping caption/badge crisp at AA contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-charcoal/55 to-transparent"
        />
      </div>
    );
  }

  const isGrill = dish.category === 'grill';
  const Icon = isGrill ? Flame : UtensilsCrossed;

  if (variant === 'thumb') {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 overflow-hidden p-3 text-center ${frameClass} ${
          dark
            ? 'border border-brass/35 bg-[#1B1713]'
            : 'border border-brass/45 bg-[#EAE2D3]'
        }`}
        role="img"
        aria-label={dish.image.alt}
      >
        <Icon
          className={`h-6 w-6 ${dark ? 'text-brass' : 'text-brass-numeral'}`}
          aria-hidden="true"
        />
        <span
          className={`font-sans text-[10px] font-semibold uppercase tracking-wider ${
            dark ? 'text-brass' : 'text-brass-text'
          }`}
        >
          {dish.id} · Photo pending
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${frameClass} ${
        dark
          ? 'border border-brass/35 bg-[#1B1713]'
          : 'border border-brass/45 bg-[#EAE2D3]'
      }`}
      role="img"
      aria-label={dish.image.alt}
    >
      <div
        className="absolute inset-0"
        style={{
          background: dark
            ? 'radial-gradient(circle at 50% 42%, rgba(178, 58, 31, 0.24) 0%, rgba(20, 17, 14, 0.95) 72%)'
            : 'radial-gradient(circle at 50% 42%, rgba(201, 168, 76, 0.22) 0%, rgba(234, 226, 211, 0.96) 76%)',
        }}
      />
      <div className="relative flex h-full w-full flex-col items-center justify-center p-4 text-center">
        <div
          className={`flex items-center justify-center rounded-full border ${
            variant === 'card' ? 'h-16 w-16' : 'h-24 w-24 md:h-28 md:w-28'
          } ${
            dark
              ? 'border-brass/45 bg-charcoal/60 text-brass'
              : 'border-brass-numeral/40 bg-rice/75 text-brass-numeral'
          }`}
        >
          <Icon className="h-7 w-7" aria-hidden="true" />
        </div>
        <span
          className={`mt-3 font-sans text-xs font-semibold uppercase tracking-wider ${
            dark ? 'text-brass' : 'text-brass-text'
          }`}
        >
          Photo Pending
        </span>
        <span
          className={`mt-1 font-sans text-xs ${
            dark ? 'text-rice/80' : 'text-smoke'
          }`}
        >
          {vesselNotes[dish.slug] ?? 'Zaeem kitchen dish'}
        </span>
      </div>
    </div>
  );
}
