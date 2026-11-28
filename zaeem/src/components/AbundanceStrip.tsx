import { Link } from 'react-router-dom';
import type { Dish } from '../data/menu';
import { dishAssetAvailability, dishObjectPositions } from '../data/assets';
import { useReveal } from '../lib/useReveal';
import { DishCard } from './DishCard';

const setInert = (el: HTMLDivElement | null) => {
  if (el) el.inert = true;
};

/** Lightweight static mirror tile for seamless marquee wrapping (minimal DOM, zero store hooks). */
function MarqueeMirrorTile({ dish, interactive = false }: { dish: Dish; interactive?: boolean }) {
  const firstPrice = dish.variants[0]?.price;
  const isSvg = dish.image.src.endsWith('.svg');
  const available = Boolean(dishAssetAvailability[dish.slug]);
  const objectPosition = dishObjectPositions[dish.slug] ?? '50% 50%';

  const content = (
    <>
      {isSvg ? (
        <div className="aspect-[4/5] w-full overflow-hidden rounded-md border border-brass/40 bg-rice-card">
          <img
            src={dish.image.src}
            alt={interactive ? dish.image.alt : ''}
            width={480}
            height={600}
            loading="lazy"
            decoding="async"
            className="h-full w-full bg-rice object-contain"
          />
        </div>
      ) : available ? (
        <div className="aspect-[4/5] w-full overflow-hidden rounded-md border border-brass/40 bg-rice-card">
          <picture className="block h-full w-full">
            <source type="image/avif" srcSet={`/images/dishes/${dish.slug}-480.avif`} />
            <img
              src={`/images/dishes/${dish.slug}-480.webp`}
              alt={interactive ? dish.image.alt : ''}
              width={480}
              height={480}
              loading="lazy"
              decoding="async"
              style={{ objectPosition }}
              className="h-full w-full object-cover"
            />
          </picture>
        </div>
      ) : (
        <div
          className={`flex aspect-[4/5] w-full items-center justify-center rounded-md border ${
            dish.category === 'grill'
              ? 'border-brass/35 bg-[#1B1713] text-brass'
              : 'border-brass/45 bg-[#EAE2D3] text-brass-text'
          }`}
        >
          <span className="font-sans text-[10px] font-semibold uppercase tracking-wider">
            {dish.id} · Photo pending
          </span>
        </div>
      )}
      <div className="mt-2.5 font-display text-base leading-tight text-ink sm:text-lg">
        {dish.name}
      </div>
      {dish.nameMl && (
        <div lang="ml" className="mt-0.5 text-xs leading-[1.6] text-leaf">
          {dish.nameMl}
        </div>
      )}
      <div className="mt-auto pt-3 font-sans text-xs font-semibold text-smoke tabular-nums">
        {firstPrice != null ? `₹${firstPrice}` : 'Price on WhatsApp'}
      </div>
    </>
  );

  if (interactive) {
    return (
      <Link
        to={`/#dish-${dish.slug}`}
        className="flex min-h-11 w-[172px] shrink-0 flex-col rounded-lg border border-ink/12 bg-rice-card p-2.5 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli sm:w-[204px] sm:p-3"
      >
        {content}
      </Link>
    );
  }

  return (
    <div className="flex w-[172px] shrink-0 flex-col rounded-lg border border-ink/12 bg-rice-card p-2.5 sm:w-[204px] sm:p-3">
      {content}
    </div>
  );
}

export function AbundanceStrip({ dishes }: { dishes: Dish[] }) {
  const reversed = [...dishes].reverse();
  const marqueeReveal = useReveal();

  return (
    <section
      ref={marqueeReveal.ref}
      aria-labelledby="abundance-heading"
      className="border-y border-brass/35 bg-[#EDE6D7] py-10 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-brass-text">
              The Full Menu
            </p>
            <h2
              id="abundance-heading"
              className="mt-1 font-display text-[32px] leading-tight text-ink md:text-[48px]"
            >
              Every dish we make.
            </h2>
          </div>
          <p className="font-sans text-xs text-smoke md:text-sm">
            Nine dishes only — tap any plate to jump or add straight to your bill.
          </p>
        </div>
      </div>

      {/* Full-bleed two-row slow marquee; duplicate loops are aria-hidden + inert */}
      <div className={`marquee-pause mt-6 space-y-3 overflow-hidden md:mt-8 md:space-y-4 ${marqueeReveal.revealClass.includes('is-revealed') ? 'marquee-running' : ''}`}>
        <div className="flex w-max gap-3 px-3 animate-marquee-left md:gap-4">
          {dishes.map((dish) => (
            <DishCard key={`r1a-${dish.slug}`} dish={dish} compact />
          ))}
          <div className="flex gap-3 md:gap-4" aria-hidden="true" ref={setInert}>
            {dishes.map((dish) => (
              <MarqueeMirrorTile key={`r1b-${dish.slug}`} dish={dish} />
            ))}
          </div>
        </div>

        <div className="flex w-max gap-3 px-3 animate-marquee-right md:gap-4">
          {reversed.map((dish) => (
            <MarqueeMirrorTile key={`r2a-${dish.slug}`} dish={dish} interactive />
          ))}
          <div className="flex gap-3 md:gap-4" aria-hidden="true" ref={setInert}>
            {reversed.map((dish) => (
              <MarqueeMirrorTile key={`r2b-${dish.slug}`} dish={dish} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
