import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import type { Dish } from '../data/menu';
import {
  shouldIncludeVariantLabel,
  type BillLineItem,
  type OrderType,
} from '../lib/whatsapp';

const safeLocalStorage: StateStorage = {
  getItem: (name: string): string | null => {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return null;
      return window.localStorage.getItem(name);
    } catch {
      return null;
    }
  },
  setItem: (name: string, value: string): void => {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return;
      window.localStorage.setItem(name, value);
    } catch {
      // Ignore storage quota or private browsing write failures
    }
  },
  removeItem: (name: string): void => {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return;
      window.localStorage.removeItem(name);
    } catch {
      // Ignore storage access errors
    }
  },
};

export function makeBillItemKey(slug: string, variantLabel: string): string {
  return `${slug}::${variantLabel}`;
}

type BillState = {
  items: BillLineItem[];
  customerName: string;
  orderType: OrderType;
  address: string;
  notes: string;
  isOpen: boolean;
  lastSentUrl: string | null;

  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (dish: Dish, variantLabel?: string) => void;
  increment: (key: string) => void;
  decrement: (key: string) => void;
  removeItem: (key: string) => void;
  clearBill: () => void;

  setCustomerName: (name: string) => void;
  setOrderType: (orderType: OrderType) => void;
  setAddress: (address: string) => void;
  setNotes: (notes: string) => void;
  setLastSentUrl: (url: string | null) => void;
};

export const useBillStore = create<BillState>()(
  persist(
    (set) => ({
      items: [],
      customerName: '',
      orderType: 'Parcel',
      address: '',
      notes: '',
      isOpen: false,
      lastSentUrl: null,

      openDrawer: () => set({ isOpen: true }),
      closeDrawer: () => set({ isOpen: false }),

      addItem: (dish, requestedVariant) =>
        set((state) => {
          const variantObj =
            dish.variants.find((v) => v.label === requestedVariant) ??
            dish.variants[0] ?? { label: 'Standard', price: null };
          const key = makeBillItemKey(dish.slug, variantObj.label);
          const existing = state.items.find((item) => item.key === key);

          if (existing) {
            return {
              lastSentUrl: null,
              items: state.items.map((item) =>
                item.key === key
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }

          const newItem: BillLineItem = {
            key,
            dishId: dish.id,
            slug: dish.slug,
            name: dish.name,
            nameMl: dish.nameMl,
            variantLabel: variantObj.label,
            includeVariantInMessage: shouldIncludeVariantLabel(
              dish.variants.length,
              variantObj.label
            ),
            price: variantObj.price,
            quantity: 1,
          };

          return {
            lastSentUrl: null,
            items: [...state.items, newItem],
          };
        }),

      increment: (key) =>
        set((state) => ({
          lastSentUrl: null,
          items: state.items.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item
          ),
        })),

      decrement: (key) =>
        set((state) => ({
          lastSentUrl: null,
          items: state.items
            .map((item) =>
              item.key === key
                ? { ...item, quantity: item.quantity - 1 }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),

      removeItem: (key) =>
        set((state) => ({
          lastSentUrl: null,
          items: state.items.filter((item) => item.key !== key),
        })),

      clearBill: () => set({ items: [], lastSentUrl: null }),

      setCustomerName: (customerName) => set({ customerName, lastSentUrl: null }),
      setOrderType: (orderType) => set({ orderType, lastSentUrl: null }),
      setAddress: (address) => set({ address, lastSentUrl: null }),
      setNotes: (notes) => set({ notes, lastSentUrl: null }),
      setLastSentUrl: (lastSentUrl) => set({ lastSentUrl }),
    }),
    {
      name: 'zaeem-hotel-bill-v1',
      storage: createJSONStorage(() => safeLocalStorage),
      partialize: (state) => ({
        items: state.items,
        customerName: state.customerName,
        orderType: state.orderType,
        address: state.address,
        notes: state.notes,
      }),
    }
  )
);
