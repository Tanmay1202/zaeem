import { WHATSAPP_NUMBER } from '../config';

export type OrderType = 'Parcel' | 'Dine-in' | 'Delivery';

export type BillLineItem = {
  key: string;
  dishId: string;
  slug: string;
  name: string;
  nameMl?: string;
  variantLabel: string;
  includeVariantInMessage: boolean;
  price: number | null;
  quantity: number;
};

export type SingleDishOrderInput = {
  name: string;
  variantLabel?: string;
  includeVariant?: boolean;
  quantity?: number;
  customerName?: string;
  orderType?: OrderType;
};

export type BillOrderInput = {
  items: BillLineItem[];
  customerName: string;
  orderType: OrderType;
  address?: string;
  notes?: string;
};

const GENERIC_SINGLE_VARIANTS = new Set(['Standard', 'Regular', 'Roll']);

export function formatDishTitle(
  name: string,
  variantLabel?: string,
  includeVariant = true
): string {
  if (!variantLabel || !includeVariant) return name;
  return `${name} (${variantLabel})`;
}

export function shouldIncludeVariantLabel(
  variantCount: number,
  variantLabel: string
): boolean {
  if (variantCount > 1) return true;
  return !GENERIC_SINGLE_VARIANTS.has(variantLabel);
}

export function formatLinePrice(price: number | null, quantity: number): string {
  if (price == null) return '₹___';
  return `₹${price * quantity}`;
}

export function computeEstimatedTotal(items: BillLineItem[]): {
  knownTotal: number;
  hasUnknownPrices: boolean;
  formatted: string;
} {
  let knownTotal = 0;
  let hasUnknownPrices = false;

  for (const item of items) {
    if (item.price == null) {
      hasUnknownPrices = true;
    } else {
      knownTotal += item.price * item.quantity;
    }
  }

  if (items.length === 0) {
    return { knownTotal: 0, hasUnknownPrices: false, formatted: '₹0' };
  }
  if (hasUnknownPrices && knownTotal === 0) {
    return { knownTotal: 0, hasUnknownPrices: true, formatted: '₹___' };
  }
  if (hasUnknownPrices) {
    return {
      knownTotal,
      hasUnknownPrices: true,
      formatted: `₹${knownTotal} + ₹___`,
    };
  }
  return { knownTotal, hasUnknownPrices: false, formatted: `₹${knownTotal}` };
}

/**
 * Single-dish WhatsApp message per BRIEF.md Section 9:
 *   Hi Zaeem! I'd like to order:
 *   • Al-Faham Chicken (Half) × 1
 *
 *   Name:
 *   Parcel / Dine-in / Delivery:
 */
export function buildSingleDishMessage(input: SingleDishOrderInput): string {
  const qty = Math.max(1, input.quantity ?? 1);
  const title = formatDishTitle(
    input.name,
    input.variantLabel,
    input.includeVariant ?? Boolean(input.variantLabel)
  );
  const nameLine = input.customerName?.trim()
    ? `Name: ${input.customerName.trim()}`
    : 'Name:';
  const typeLine = input.orderType
    ? `Parcel / Dine-in / Delivery: ${input.orderType}`
    : 'Parcel / Dine-in / Delivery:';

  return [
    "Hi Zaeem! I'd like to order:",
    `• ${title} × ${qty}`,
    '',
    nameLine,
    typeLine,
  ].join('\n');
}

/**
 * Full hotel-bill WhatsApp message per BRIEF.md Section 9:
 *   Hi Zaeem! New order:
 *   • Kerala Biriyani – Chicken × 2 — ₹___
 *   • Al-Faham Chicken (Half) × 1 — ₹___
 *   Estimated total: ₹___
 *   Name: ___
 *   Type: Parcel
 *   Notes: ___
 */
export function buildBillMessage(input: BillOrderInput): string {
  const itemLines = input.items.map(item => {
    const title = formatDishTitle(
      item.name,
      item.variantLabel,
      item.includeVariantInMessage
    );
    const linePrice = formatLinePrice(item.price, item.quantity);
    return `• ${title} × ${item.quantity} — ${linePrice}`;
  });

  const { formatted: totalText } = computeEstimatedTotal(input.items);
  const cleanName = input.customerName.trim() || '___';
  const cleanNotes = input.notes?.trim() || '___';

  const lines = [
    'Hi Zaeem! New order:',
    ...itemLines,
    `Estimated total: ${totalText}`,
    `Name: ${cleanName}`,
    `Type: ${input.orderType}`,
  ];

  if (input.orderType === 'Delivery') {
    const cleanAddress = input.address?.trim() || '___';
    lines.push(`Address: ${cleanAddress}`);
  }

  lines.push(`Notes: ${cleanNotes}`);
  return lines.join('\n');
}

export function buildWhatsAppUrl(
  message: string,
  phone: string = WHATSAPP_NUMBER
): string {
  const sanitizedPhone = phone.replace(/\s+/g, '').replace(/^\+/, '');
  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`;
}

export function buildSingleDishWhatsAppUrl(
  input: SingleDishOrderInput,
  phone: string = WHATSAPP_NUMBER
): string {
  return buildWhatsAppUrl(buildSingleDishMessage(input), phone);
}

export function buildBillWhatsAppUrl(
  input: BillOrderInput,
  phone: string = WHATSAPP_NUMBER
): string {
  return buildWhatsAppUrl(buildBillMessage(input), phone);
}
