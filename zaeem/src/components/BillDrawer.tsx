import '@fontsource/chilanka/malayalam-400.css';
import { useEffect, useRef, useState } from 'react';
import { ExternalLink, MessageCircle, Trash2, X } from 'lucide-react';
import { WHATSAPP_CONFIRMED, WHATSAPP_NUMBER } from '../config';
import {
  buildBillWhatsAppUrl,
  computeEstimatedTotal,
  formatDishTitle,
  formatLinePrice,
  type OrderType,
} from '../lib/whatsapp';
import { useBillStore } from '../store/billStore';
import { Button } from './Button';
import { QuantityStepper } from './QuantityStepper';

const ORDER_TYPES: OrderType[] = ['Parcel', 'Dine-in', 'Delivery'];

export function BillDrawer() {
  const {
    items,
    customerName,
    orderType,
    address,
    notes,
    isOpen,
    lastSentUrl,
    closeDrawer,
    increment,
    decrement,
    removeItem,
    clearBill,
    setCustomerName,
    setOrderType,
    setAddress,
    setNotes,
    setLastSentUrl,
  } = useBillStore();

  const [validationError, setValidationError] = useState<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setValidationError(null);
        closeDrawer();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeDrawer]);

  if (!isOpen) return null;

  const { formatted: estimatedTotal } = computeEstimatedTotal(items);

  function handleSendOrder() {
    if (items.length === 0) return;
    if (!customerName.trim()) {
      setValidationError('Please enter your name so Zaeem can identify your bill.');
      return;
    }
    if (orderType === 'Delivery' && !address.trim()) {
      setValidationError('Please enter your delivery address.');
      return;
    }

    setValidationError(null);
    const url = buildBillWhatsAppUrl(
      {
        items,
        customerName,
        orderType,
        address: orderType === 'Delivery' ? address : undefined,
        notes,
      },
      WHATSAPP_NUMBER
    );

    setLastSentUrl(url);
    try {
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch {
      // Pop-up blockers are handled by the fallback link shown below
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end md:items-stretch"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bill-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-charcoal/55 backdrop-blur-[2px]"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Receipt / Hotel Bill Slip Container */}
      <div className="relative z-10 flex max-h-[90vh] w-full flex-col md:max-h-screen md:w-[420px]">
        {/* Perforated serrated paper top edge */}
        <div
          aria-hidden="true"
          className="h-3 w-full shrink-0"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='12' viewBox='0 0 16 12'%3E%3Cpolygon points='0,12 8,0 16,12' fill='%23F8F4EC'/%3E%3C/svg%3E\")",
            backgroundRepeat: 'repeat-x',
            backgroundSize: '16px 12px',
          }}
        />

        {/* Bill Body with faint notebook margin rule */}
        <div className="relative flex min-h-0 flex-1 flex-col bg-[#F8F4EC] text-ink shadow-2xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-4 w-px bg-chilli/20 md:left-5"
          />

          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b-2 border-dashed border-ink/20 py-3.5 pl-7 pr-4 md:py-4 md:pl-8 md:pr-5">
            <div>
              <div className="flex flex-wrap items-baseline gap-2">
                <h2
                  id="bill-drawer-title"
                  className="font-display text-[28px] leading-none text-ink"
                >
                  Your Zaeem bill
                </h2>
                <span
                  lang="ml"
                  className="ml-hand text-sm leading-[1.6] text-leaf"
                >
                  ചൂടോടെ
                </span>
              </div>
              <p className="mt-0.5 font-[family-name:var(--font-ml-hand)] text-xs text-smoke">
                Hotel bill slip · {orderType}
              </p>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeDrawer}
              aria-label="Close bill drawer"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-ink hover:bg-ink/5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Slip Content */}
          <div className="min-h-0 flex-1 overflow-y-auto py-3 pl-7 pr-4 md:pl-8 md:pr-5">
            {items.length === 0 ? (
              <div className="py-10 text-center">
                <p className="font-display text-2xl text-ink">
                  Your bill slip is empty.
                </p>
                <p className="mt-1 font-sans text-sm text-smoke">
                  Add dishes from The Nine to prepare your WhatsApp order.
                </p>
                <div className="mt-5">
                  <Button
                    variant="secondary"
                    href="#the-nine"
                    onClick={closeDrawer}
                  >
                    Browse The Nine
                  </Button>
                </div>
              </div>
            ) : (
              <>
                {/* Itemized Line Items */}
                <ul className="divide-y divide-dashed divide-ink/20" aria-label="Bill line items">
                  {items.map((item) => {
                    const displayTitle = formatDishTitle(
                      item.name,
                      item.variantLabel,
                      item.includeVariantInMessage
                    );
                    const priceText = formatLinePrice(item.price, item.quantity);

                    return (
                      <li key={item.key} className="py-2 first:pt-0">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <p className="font-sans text-sm font-semibold text-ink leading-snug">
                              {displayTitle}
                            </p>
                            {item.nameMl && (
                              <p
                                lang="ml"
                                className="text-xs leading-[1.6] text-leaf"
                              >
                                {item.nameMl}
                              </p>
                            )}
                          </div>
                          <span className="shrink-0 font-sans text-sm font-semibold text-ink tabular-nums">
                            {priceText}
                          </span>
                        </div>

                        <div className="mt-1.5 flex items-center justify-between">
                          <QuantityStepper
                            quantity={item.quantity}
                            itemLabel={displayTitle}
                            onDecrement={() => decrement(item.key)}
                            onIncrement={() => increment(item.key)}
                          />
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${displayTitle} from bill`}
                            className="inline-flex min-h-11 items-center gap-1 px-2 font-sans text-xs text-smoke hover:text-chilli cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {/* Estimated Total + Disclaimer */}
                <div className="mt-2 border-t-2 border-dashed border-ink/25 pt-3">
                  <div className="flex items-baseline justify-between">
                    <span className="font-sans text-base font-bold text-ink">
                      Estimated total
                    </span>
                    <span className="font-sans text-lg font-bold text-ink tabular-nums">
                      {estimatedTotal}
                    </span>
                  </div>
                  <p className="mt-1 font-sans text-xs text-smoke">
                    Prices are estimates — Zaeem confirms on WhatsApp.
                  </p>
                </div>

                {/* Order Details Form */}
                <form
                  className="mt-4 space-y-3 border-t border-dashed border-ink/20 pt-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendOrder();
                  }}
                  noValidate
                >
                  <div>
                    <label
                      htmlFor="bill-customer-name"
                      className="block font-sans text-xs font-bold uppercase tracking-wider text-ink"
                    >
                      Your name <span className="text-chilli">*</span>
                    </label>
                    <input
                      id="bill-customer-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (validationError) setValidationError(null);
                      }}
                      placeholder="Enter your name"
                      className="mt-1 min-h-11 w-full rounded-md border border-ink/25 bg-rice px-3 py-2 font-sans text-sm text-ink placeholder:text-smoke/55 focus:border-chilli focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli"
                    />
                  </div>

                  {/* Parcel / Dine-in / Delivery Toggle */}
                  <div>
                    <span className="block font-sans text-xs font-bold uppercase tracking-wider text-ink">
                      Order type
                    </span>
                    <div
                      className="mt-1 grid grid-cols-3 gap-2"
                      role="group"
                      aria-label="Order type"
                    >
                      {ORDER_TYPES.map((type) => {
                        const active = orderType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            aria-pressed={active}
                            onClick={() => {
                              setOrderType(type);
                              if (validationError) setValidationError(null);
                            }}
                            className={`min-h-11 rounded-md border px-2 py-2 font-sans text-xs font-semibold transition-colors cursor-pointer ${
                              active
                                ? 'border-leaf bg-leaf text-white'
                                : 'border-ink/25 bg-rice text-ink hover:border-ink/50'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Address field ONLY when Delivery is selected */}
                  {orderType === 'Delivery' && (
                    <div>
                      <label
                        htmlFor="bill-delivery-address"
                        className="block font-sans text-xs font-bold uppercase tracking-wider text-ink"
                      >
                        Delivery address <span className="text-chilli">*</span>
                      </label>
                      <textarea
                        id="bill-delivery-address"
                        rows={1}
                        required
                        value={address}
                        onChange={(e) => {
                          setAddress(e.target.value);
                          if (validationError) setValidationError(null);
                        }}
                        placeholder="House / flat, road, nearby landmark"
                        className="mt-1 min-h-11 w-full rounded-md border border-ink/25 bg-rice px-3 py-2 font-sans text-sm text-ink placeholder:text-smoke/55 focus:border-chilli focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli"
                      />
                    </div>
                  )}

                  {/* Kitchen / Order Notes */}
                  <div>
                    <label
                      htmlFor="bill-notes"
                      className="flex items-baseline justify-between font-sans text-xs font-bold uppercase tracking-wider text-ink"
                    >
                      <span>Notes (optional)</span>
                      <span className="font-[family-name:var(--font-ml-hand)] text-xs font-normal normal-case tracking-normal text-smoke">
                        kitchen note
                      </span>
                    </label>
                    <textarea
                      id="bill-notes"
                      rows={1}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Spice preference, parcel notes, timing"
                      className="mt-1 min-h-11 w-full rounded-md border border-ink/25 bg-rice px-3 py-2 font-sans text-sm text-ink placeholder:text-smoke/55 focus:border-chilli focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli"
                    />
                  </div>

                  {validationError && (
                    <p
                      role="alert"
                      className="rounded-md border border-chilli/40 bg-chilli/10 px-3 py-2 font-sans text-xs font-semibold text-chilli"
                    >
                      {validationError}
                    </p>
                  )}
                </form>

                {lastSentUrl && (
                  <div
                    role="status"
                    className="mt-4 rounded-md border border-leaf/35 bg-leaf/10 p-3 font-sans text-xs text-ink"
                  >
                    <p className="font-semibold text-leaf">
                      WhatsApp order message prepared.
                    </p>
                    {!WHATSAPP_CONFIRMED && (
                      <p className="mt-1 text-[11px] text-smoke">
                        Using placeholder number <code>{WHATSAPP_NUMBER}</code> (OWNER-CONFIRM).
                      </p>
                    )}
                    <a
                      href={lastSentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="wa-order-link"
                      className="mt-2 inline-flex min-h-11 items-center gap-1.5 font-semibold text-chilli underline"
                    >
                      <span>Open wa.me order link</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Sticky Drawer Footer */}
          {items.length > 0 && (
            <div className="border-t border-dashed border-ink/20 bg-[#F8F4EC] py-3 pl-7 pr-4 md:py-4 md:pl-8 md:pr-5">
              <Button
                variant="primary"
                size="md"
                fullWidth
                onClick={handleSendOrder}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send order on WhatsApp</span>
              </Button>

              <div className="mt-2 flex items-center justify-between">
                <span className="font-[family-name:var(--font-ml-hand)] text-xs text-smoke">
                  Bill stays saved until cleared
                </span>
                <button
                  type="button"
                  onClick={clearBill}
                  className="inline-flex min-h-11 items-center px-2 font-sans text-xs font-semibold text-smoke hover:text-chilli cursor-pointer"
                >
                  Clear bill
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
