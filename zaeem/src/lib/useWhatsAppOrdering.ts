import { WHATSAPP_NUMBER } from '../config';
import type { Dish } from '../data/menu';
import {
  buildSingleDishWhatsAppUrl,
  buildWhatsAppUrl,
  shouldIncludeVariantLabel,
} from './whatsapp';
import { useBillStore } from '../store/billStore';

export function useWhatsAppOrdering() {
  const items = useBillStore((s) => s.items);
  const openDrawer = useBillStore((s) => s.openDrawer);

  function orderSingleDish(dish: Dish, variantLabel: string, qty: number) {
    const url = buildSingleDishWhatsAppUrl(
      {
        name: dish.name,
        variantLabel,
        includeVariant: shouldIncludeVariantLabel(dish.variants.length, variantLabel),
        quantity: qty,
      },
      WHATSAPP_NUMBER
    );
    try {
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch {
      window.location.href = url;
    }
  }

  function orderGeneralWhatsApp() {
    if (items.length > 0) {
      openDrawer();
      return;
    }
    const url = buildWhatsAppUrl("Hi Zaeem! I'd like to place an order.", WHATSAPP_NUMBER);
    try {
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch {
      window.location.href = url;
    }
  }

  return { orderSingleDish, orderGeneralWhatsApp };
}
