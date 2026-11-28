import { useState } from 'react';
import { MessageCircle, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Dish } from '../data/menu';
import { makeBillItemKey, useBillStore } from '../store/billStore';
import { useReveal } from '../lib/useReveal';
import { DishMedia } from './DishMedia';
import { DishNameLockup } from './DishNameLockup';
import { QuantityStepper } from './QuantityStepper';

export function DishCard({
  dish,
  onOrderDish,
  showFullDetails = false,
  compact = false,
  revealIndex = 0,
  priority = false,
}: {
  dish: Dish;
  onOrderDish?: (dish: Dish, variantLabel: string, qty: number) => void;
  showFullDetails?: boolean;
  compact?: boolean;
  revealIndex?: number;
  priority?: boolean;
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeVariant = dish.variants[selectedIdx] ?? dish.variants[0];
  const itemKey = makeBillItemKey(dish.slug, activeVariant.label);

  const quantity = useBillStore(
    (s) => s.items.find((i) => i.key === itemKey)?.quantity ?? 0
  );
  const addItem = useBillStore((s) => s.addItem);
  const increment = useBillStore((s) => s.increment);
  const decrement = useBillStore((s) => s.decrement);

  const priceText =
    activeVariant?.price != null ? `₹${activeVariant.price}` : 'Price on WhatsApp';
  const shouldReveal = showFullDetails && revealIndex >= 3;
  const reveal = useReveal(!shouldReveal);

  if (compact) {
    return (
      <article
        className="group flex w-[172px] shrink-0 flex-col rounded-lg border border-ink/12 bg-rice-card p-2.5 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-md sm:w-[204px] sm:p-3"
      >
        <Link
          to={`/#dish-${dish.slug}`}
          className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli"
        >
          <DishMedia dish={dish} variant="thumb" />
          <div className="mt-2.5 flex items-baseline justify-between gap-2">
            <DishNameLockup name={dish.name} nameMl={dish.nameMl} size="compact" />
          </div>
        </Link>

        <div className="mt-auto pt-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-sans text-xs font-semibold text-smoke tabular-nums">
              {priceText}
            </span>
            {quantity > 0 ? (
              <QuantityStepper
                quantity={quantity}
                itemLabel={dish.name}
                onDecrement={() => decrement(itemKey)}
                onIncrement={() => increment(itemKey)}
              />
            ) : (
              <button
                type="button"
                onClick={() => addItem(dish, activeVariant.label)}
                aria-label={`Add ${dish.name} to bill`}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-ink/20 bg-rice text-ink transition-colors hover:border-chilli hover:text-chilli cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      ref={shouldReveal ? reveal.ref : undefined}
      style={shouldReveal ? { transitionDelay: `${Math.min(revealIndex * 40, 200)}ms` } : undefined}
      className={`group flex flex-col rounded-lg border border-ink/12 bg-rice-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md md:p-5 ${
        shouldReveal ? reveal.revealClass : ''
      }`}
    >
      <Link
        to={`/#dish-${dish.slug}`}
        className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli"
      >
        <DishMedia dish={dish} variant={compact ? 'thumb' : 'card'} priority={priority} />
        <div className="mt-3 flex items-baseline justify-between gap-2">
          <DishNameLockup
            name={dish.name}
            nameMl={dish.nameMl}
            size={compact ? 'compact' : 'card'}
          />
          {showFullDetails && (
            <span className="shrink-0 font-display text-2xl leading-none text-brass-numeral">
              {dish.id}
            </span>
          )}
        </div>
      </Link>

      {showFullDetails && (
        <>
          <p className="mt-2.5 font-sans text-sm leading-relaxed text-ink/85">
            {dish.description}
          </p>

          <div
            className="mt-3 flex flex-wrap gap-1.5"
            role="group"
            aria-label={`Portion variants for ${dish.name}`}
          >
            {dish.variants.map((variant, idx) => {
              const selected = idx === selectedIdx;
              const vPrice = variant.price != null ? `₹${variant.price}` : 'Price on WhatsApp';
              return (
                <button
                  key={variant.label}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedIdx(idx)}
                  className={`min-h-11 rounded border px-2.5 py-1.5 font-sans text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                    selected
                      ? 'border-leaf bg-leaf/10 text-leaf'
                      : 'border-ink/20 text-smoke hover:border-ink/45'
                  }`}
                >
                  {variant.label} · {vPrice}
                </button>
              );
            })}
          </div>
        </>
      )}

      <div className="mt-auto pt-3">
        {showFullDetails ? (
          <div className="flex flex-col gap-2">
            {onOrderDish && (
              <button
                type="button"
                aria-label={`Order this on WhatsApp — ${dish.name}`}
                onClick={() =>
                  onOrderDish(dish, activeVariant.label, Math.max(1, quantity))
                }
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-chilli px-3.5 py-2.5 font-sans text-sm font-semibold text-white transition-colors hover:bg-[#9B3119] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order this on WhatsApp</span>
              </button>
            )}
            {quantity > 0 ? (
              <div className="flex items-center justify-between rounded-md border border-brass/40 px-3 py-1">
                <span className="font-sans text-xs font-semibold text-ink">
                  In bill ({activeVariant.label})
                </span>
                <QuantityStepper
                  quantity={quantity}
                  itemLabel={`${dish.name} (${activeVariant.label})`}
                  onDecrement={() => decrement(itemKey)}
                  onIncrement={() => increment(itemKey)}
                />
              </div>
            ) : (
              <button
                type="button"
                aria-label={`Add to bill — ${dish.name}`}
                onClick={() => addItem(dish, activeVariant.label)}
                className="inline-flex min-h-11 w-full items-center justify-center rounded-md border border-ink/30 px-3.5 py-2 font-sans text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-ink/5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Add to bill
              </button>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2">
            <span className="font-sans text-xs font-semibold text-smoke tabular-nums">
              {priceText}
            </span>
            {quantity > 0 ? (
              <QuantityStepper
                quantity={quantity}
                itemLabel={dish.name}
                onDecrement={() => decrement(itemKey)}
                onIncrement={() => increment(itemKey)}
              />
            ) : (
              <button
                type="button"
                onClick={() => addItem(dish, activeVariant.label)}
                aria-label={`Add ${dish.name} to bill`}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-ink/20 bg-rice text-ink transition-colors hover:border-chilli hover:text-chilli cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
