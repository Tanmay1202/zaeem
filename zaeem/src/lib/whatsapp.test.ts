import { describe, expect, it } from 'vitest';
import {
  buildBillMessage,
  buildBillWhatsAppUrl,
  buildSingleDishMessage,
  buildSingleDishWhatsAppUrl,
  computeEstimatedTotal,
  type BillLineItem,
} from './whatsapp';

function decodeWaUrl(url: string): string {
  const parsed = new URL(url);
  expect(parsed.origin).toBe('https://wa.me');
  const encodedText = parsed.searchParams.get('text');
  expect(encodedText).not.toBeNull();
  return encodedText ?? '';
}

describe('whatsapp message builders', () => {
  it('builds single-dish pre-filled message and round-trips through wa.me URL', () => {
    const msg = buildSingleDishMessage({
      name: 'Al-Faham Chicken',
      variantLabel: 'Half',
      includeVariant: true,
      quantity: 1,
    });

    expect(msg).toBe(
      [
        "Hi Zaeem! I'd like to order:",
        '• Al-Faham Chicken (Half) × 1',
        '',
        'Name:',
        'Parcel / Dine-in / Delivery:',
      ].join('\n')
    );

    const url = buildSingleDishWhatsAppUrl(
      {
        name: 'Al-Faham Chicken',
        variantLabel: 'Half',
        includeVariant: true,
        quantity: 1,
      },
      '919876543210'
    );

    expect(url.startsWith('https://wa.me/919876543210?text=')).toBe(true);
    expect(decodeWaUrl(url)).toBe(msg);
  });

  it('builds multi-item bill with distinct variants and exact total', () => {
    const items: BillLineItem[] = [
      {
        key: 'al-faham-chicken::Half',
        dishId: '04',
        slug: 'al-faham-chicken',
        name: 'Al-Faham Chicken',
        nameMl: 'അൽഫാം ചിക്കൻ',
        variantLabel: 'Half',
        includeVariantInMessage: true,
        price: 320,
        quantity: 1,
      },
      {
        key: 'al-faham-chicken::Full',
        dishId: '04',
        slug: 'al-faham-chicken',
        name: 'Al-Faham Chicken',
        nameMl: 'അൽഫാം ചിക്കൻ',
        variantLabel: 'Full',
        includeVariantInMessage: true,
        price: 600,
        quantity: 2,
      },
      {
        key: 'kerala-biriyani-chicken::Standard',
        dishId: '02',
        slug: 'kerala-biriyani-chicken',
        name: 'Kerala Biriyani — Chicken',
        nameMl: 'കോഴി ബിരിയാണി',
        variantLabel: 'Standard',
        includeVariantInMessage: false,
        price: 220,
        quantity: 2,
      },
    ];

    const msg = buildBillMessage({
      items,
      customerName: 'Ameen',
      orderType: 'Parcel',
      notes: 'Extra pickle',
    });

    expect(msg).toContain('• Al-Faham Chicken (Half) × 1 — ₹320');
    expect(msg).toContain('• Al-Faham Chicken (Full) × 2 — ₹1200');
    expect(msg).toContain('• Kerala Biriyani — Chicken × 2 — ₹440');
    expect(msg).toContain('Estimated total: ₹1960');
    expect(msg).toContain('Name: Ameen');
    expect(msg).toContain('Type: Parcel');
    expect(msg).toContain('Notes: Extra pickle');
    expect(msg).not.toContain('Address:');
  });

  it('handles null prices without NaN or ₹0', () => {
    const allNull: BillLineItem[] = [
      {
        key: 'chatti-choru::Regular',
        dishId: '01',
        slug: 'chatti-choru',
        name: 'Chatti Choru',
        variantLabel: 'Regular',
        includeVariantInMessage: false,
        price: null,
        quantity: 2,
      },
      {
        key: 'al-faham-chicken::Half',
        dishId: '04',
        slug: 'al-faham-chicken',
        name: 'Al-Faham Chicken',
        variantLabel: 'Half',
        includeVariantInMessage: true,
        price: null,
        quantity: 1,
      },
    ];

    const msgAllNull = buildBillMessage({
      items: allNull,
      customerName: 'Suhail',
      orderType: 'Dine-in',
    });

    expect(msgAllNull).toContain('• Chatti Choru × 2 — ₹___');
    expect(msgAllNull).toContain('• Al-Faham Chicken (Half) × 1 — ₹___');
    expect(msgAllNull).toContain('Estimated total: ₹___');
    expect(msgAllNull).not.toContain('NaN');

    const mixed: BillLineItem[] = [
      ...allNull,
      {
        key: 'shawarma::Roll',
        dishId: '07',
        slug: 'shawarma',
        name: 'Shawarma',
        variantLabel: 'Roll',
        includeVariantInMessage: false,
        price: 120,
        quantity: 2,
      },
    ];
    expect(computeEstimatedTotal(mixed).formatted).toBe('₹240 + ₹___');
  });

  it('includes Address only when orderType is Delivery', () => {
    const items: BillLineItem[] = [
      {
        key: 'shawarma::Roll',
        dishId: '07',
        slug: 'shawarma',
        name: 'Shawarma',
        variantLabel: 'Roll',
        includeVariantInMessage: false,
        price: null,
        quantity: 1,
      },
    ];

    const deliveryMsg = buildBillMessage({
      items,
      customerName: 'Nadia',
      orderType: 'Delivery',
      address: '14 Beach Road, Gate 2',
      notes: '',
    });

    expect(deliveryMsg).toContain('Type: Delivery');
    expect(deliveryMsg).toContain('Address: 14 Beach Road, Gate 2');
    expect(deliveryMsg).toContain('Notes: ___');
  });

  it('preserves special characters (₹, ×, Malayalam) through URL encoding & decoding', () => {
    const items: BillLineItem[] = [
      {
        key: 'ghee-rice-chicken::Standard',
        dishId: '05',
        slug: 'ghee-rice-chicken',
        name: 'Ghee Rice Chicken (നെയ്ച്ചോറ് & ചിക്കൻ)',
        variantLabel: 'Standard',
        includeVariantInMessage: false,
        price: null,
        quantity: 3,
      },
    ];

    const raw = buildBillMessage({
      items,
      customerName: 'റഷീദ്',
      orderType: 'Parcel',
      notes: 'ചൂടോടെ · × 3 pack · ₹ separate',
    });

    const url = buildBillWhatsAppUrl(
      {
        items,
        customerName: 'റഷീദ്',
        orderType: 'Parcel',
        notes: 'ചൂടോടെ · × 3 pack · ₹ separate',
      },
      '+91 9876543210'
    );

    expect(url.startsWith('https://wa.me/919876543210?text=')).toBe(true);
    const decoded = decodeWaUrl(url);
    expect(decoded).toBe(raw);
    expect(decoded).toContain('₹');
    expect(decoded).toContain('×');
    expect(decoded).toContain('നെയ്ച്ചോറ് & ചിക്കൻ');
    expect(decoded).toContain('ചൂടോടെ');
  });

  it('handles a very long 12-line order without loss or truncation', () => {
    const longItems: BillLineItem[] = Array.from({ length: 12 }, (_, idx) => ({
      key: `dish-${idx}::Half`,
      dishId: String(idx + 1).padStart(2, '0'),
      slug: `dish-${idx}`,
      name: `Zaeem Dish Item ${idx + 1}`,
      variantLabel: 'Half',
      includeVariantInMessage: true,
      price: null,
      quantity: idx + 1,
    }));

    const payload = {
      items: longItems,
      customerName: 'Faisal',
      orderType: 'Delivery' as const,
      address: 'Flat 4B, Harbour Apartments, Opposite Old Jetty Road',
      notes: 'Please pack gravies separately and label each container.',
    };

    const raw = buildBillMessage(payload);
    const url = buildBillWhatsAppUrl(payload, '919876543210');
    const decoded = decodeWaUrl(url);

    expect(decoded).toBe(raw);
    for (let i = 1; i <= 12; i++) {
      expect(decoded).toContain(`• Zaeem Dish Item ${i} (Half) × ${i} — ₹___`);
    }
  });

  it('defaults wa.me links to configured Zaeem number 917508193993', () => {
    const url = buildSingleDishWhatsAppUrl({
      name: 'Chatti Choru',
      variantLabel: 'Regular',
      includeVariant: false,
      quantity: 1,
    });
    expect(url.startsWith('https://wa.me/917508193993?text=')).toBe(true);
    expect(decodeWaUrl(url)).toContain('• Chatti Choru × 1');
  });
});
