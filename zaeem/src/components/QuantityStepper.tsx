import { Minus, Plus } from 'lucide-react';

export function QuantityStepper({
  quantity,
  itemLabel,
  onDecrement,
  onIncrement,
  dark = false,
}: {
  quantity: number;
  itemLabel: string;
  onDecrement: () => void;
  onIncrement: () => void;
  dark?: boolean;
}) {
  const borderClass = dark
    ? 'border-rice/30 text-rice'
    : 'border-ink/25 text-ink';
  const btnHoverClass = dark ? 'hover:bg-rice/10' : 'hover:bg-ink/5';

  return (
    <div
      className={`inline-flex items-center rounded-md border ${borderClass}`}
      role="group"
      aria-label={`Quantity for ${itemLabel}`}
    >
      <button
        type="button"
        onClick={onDecrement}
        aria-label={`Decrease quantity for ${itemLabel}`}
        className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-l-md transition-colors cursor-pointer ${btnHoverClass}`}
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>
      <span
        className="min-w-9 text-center font-sans text-sm font-semibold tabular-nums"
        aria-live="polite"
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={onIncrement}
        aria-label={`Increase quantity for ${itemLabel}`}
        className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-r-md transition-colors cursor-pointer ${btnHoverClass}`}
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
