import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import type { Dish } from '../data/menu';
import { stringsMl } from '../data/strings-ml';
import { makeBillItemKey, useBillStore } from '../store/billStore';
import { useReveal } from '../lib/useReveal';
import { Badge } from './Badge';
import { Button } from './Button';
import { DishMedia } from './DishMedia';
import { DishNameLockup } from './DishNameLockup';
import { JaaliDivider } from './JaaliDivider';
import { ParallaxFrame } from './ParallaxFrame';
import { QuantityStepper } from './QuantityStepper';

export function DishChapter({
  dish,
  index,
  onOrderDishWhatsApp,
}: {
  dish: Dish;
  index: number;
  onOrderDishWhatsApp: (dish: Dish, variantLabel: string, qty: number) => void;
}) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const selectedVariant = dish.variants[selectedVariantIdx] ?? dish.variants[0];
  const itemKey = makeBillItemKey(dish.slug, selectedVariant.label);

  const currentQty = useBillStore(
    (s) => s.items.find((item) => item.key === itemKey)?.quantity ?? 0
  );
  const addItem = useBillStore((s) => s.addItem);
  const increment = useBillStore((s) => s.increment);
  const decrement = useBillStore((s) => s.decrement);

  // Locked direction: ONE full-bleed dark charcoal chapter for Al-Faham
  const isGrillChapter = dish.category === 'grill';
  const flipDesktop = index % 2 === 1;
  const colOrderClass = `md:col-span-6 ${flipDesktop ? 'md:order-2' : 'md:order-1'}`;
  const reveal = useReveal(index === 0);

  const editorialBody = (
    <>
      <div className="hidden items-center gap-3 md:mb-3 md:flex">
        <span
          className={`font-display text-7xl leading-none ${
            isGrillChapter ? 'text-brass' : 'text-brass-numeral'
          }`}
        >
          {dish.id}
        </span>
        {isGrillChapter && stringsMl.badgeFresh.text && (
          <Badge tone="dark" lang="ml">
            {stringsMl.badgeFresh.text} · Charcoal Grill
          </Badge>
        )}
      </div>

      <DishNameLockup
        name={dish.name}
        nameMl={dish.nameMl}
        size="chapter"
        dark={isGrillChapter}
      />

      <p
        className={`mt-3 max-w-lg font-sans text-base leading-relaxed md:mt-4 md:text-[17px] ${
          isGrillChapter ? 'text-rice/85' : 'text-ink/85'
        }`}
      >
        {dish.description}
      </p>

      {/* Variants & Price Row */}
      <div
        className="mt-4 flex flex-wrap gap-2 md:mt-5"
        role="group"
        aria-label={`Portion options for ${dish.name}`}
      >
        {dish.variants.map((variant, idx) => {
          const isSelected = idx === selectedVariantIdx;
          const priceDisplay =
            variant.price != null ? `₹${variant.price}` : 'Price on WhatsApp';
          return (
            <button
              key={variant.label}
              type="button"
              onClick={() => setSelectedVariantIdx(idx)}
              aria-pressed={isSelected}
              className={`min-h-11 rounded-md border px-3.5 py-2 font-sans text-xs font-semibold transition-colors cursor-pointer tabular-nums md:text-sm ${
                isSelected
                  ? isGrillChapter
                    ? 'border-brass bg-brass/15 text-rice'
                    : 'border-leaf bg-leaf/10 text-leaf'
                  : isGrillChapter
                    ? 'border-rice/25 text-rice/80 hover:border-rice/50'
                    : 'border-ink/20 text-smoke hover:border-ink/45'
              }`}
            >
              {variant.label} · {priceDisplay}
            </button>
          );
        })}
      </div>

      {/* Action Row — Order this on WhatsApp (primary) + Add to bill / stepper */}
      <div className="mt-5 flex flex-col gap-2.5 lg:flex-row lg:items-center">
        <Button
          variant="primary"
          size="md"
          aria-label={`Order this on WhatsApp — ${dish.name}`}
          onClick={() =>
            onOrderDishWhatsApp(dish, selectedVariant.label, Math.max(1, currentQty))
          }
          className="whitespace-nowrap lg:flex-1"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Order this on WhatsApp</span>
        </Button>

        {currentQty === 0 ? (
          <Button
            variant={isGrillChapter ? 'outline-dark' : 'secondary'}
            size="md"
            aria-label={`Add to bill — ${dish.name}`}
            onClick={() => addItem(dish, selectedVariant.label)}
            className="whitespace-nowrap lg:flex-1"
          >
            Add to bill
          </Button>
        ) : (
          <div className="flex items-center justify-between gap-3 rounded-md border border-brass/40 px-3 py-1 lg:flex-1">
            <span
              className={`font-sans text-xs font-semibold ${
                isGrillChapter ? 'text-rice' : 'text-ink'
              }`}
            >
              In bill ({selectedVariant.label})
            </span>
            <QuantityStepper
              quantity={currentQty}
              itemLabel={`${dish.name} (${selectedVariant.label})`}
              dark={isGrillChapter}
              onDecrement={() => decrement(itemKey)}
              onIncrement={() => increment(itemKey)}
            />
          </div>
        )}
      </div>
    </>
  );

  return (
    <section
      id={`dish-${dish.slug}`}
      style={
        index >= 2
          ? { contentVisibility: 'auto', containIntrinsicSize: 'auto 680px' }
          : undefined
      }
      className={isGrillChapter ? 'bg-charcoal text-rice' : 'bg-rice text-ink'}
    >
      <div className="mx-auto max-w-6xl px-4 py-7 md:px-10 md:py-14">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center md:gap-12">
          {/* Mobile numeral sits tightly above media; desktop integrates inside text column */}
          <div className="flex items-baseline justify-between md:hidden">
            <span
              className={`font-display text-5xl leading-none ${
                isGrillChapter ? 'text-brass' : 'text-brass-numeral'
              }`}
            >
              {dish.id}
            </span>
            {isGrillChapter && stringsMl.badgeFresh.text && (
              <Badge tone="dark" lang="ml">
                {stringsMl.badgeFresh.text} · Charcoal Grill
              </Badge>
            )}
          </div>

          {/* Arched Image Column with <= 8% scroll parallax */}
          <div
            className={`md:col-span-6 ${
              flipDesktop ? 'md:order-1' : 'md:order-2'
            }`}
          >
            <ParallaxFrame className="arch-mask arch-mask--chapter">
              <DishMedia dish={dish} variant="chapter" dark={isGrillChapter} parallax />
            </ParallaxFrame>
          </div>

          {/* Editorial Content Column (first chapter revealed immediately for fast LCP) */}
          <div
            ref={index > 0 ? reveal.ref : undefined}
            className={`${colOrderClass} ${index > 0 ? reveal.revealClass : ''}`}
          >
            {editorialBody}
          </div>
        </div>
      </div>

      {/* Jaali divider band between chapters */}
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        <JaaliDivider dark={isGrillChapter} />
      </div>
    </section>
  );
}
