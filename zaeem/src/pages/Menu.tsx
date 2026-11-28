import { useMemo, useState } from 'react';
import { menuDishes, type Dish } from '../data/menu';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { useWhatsAppOrdering } from '../lib/useWhatsAppOrdering';
import { DishCard } from '../components/DishCard';
import { JaaliDivider } from '../components/JaaliDivider';
import { SiteLayout } from '../components/SiteLayout';

type FilterValue = 'all' | Dish['category'];

const CATEGORY_FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All Nine' },
  { value: 'meals', label: 'Meals' },
  { value: 'rice', label: 'Rice & Biriyani' },
  { value: 'grill', label: 'Charcoal Grill' },
  { value: 'breads-curries', label: 'Breads & Curries' },
  { value: 'rolls', label: 'Rolls' },
];

export default function Menu() {
  useDocumentTitle(
    'Menu — Zaeem',
    'Browse all nine Zaeem dishes by category, add portions to your bill, or order directly on WhatsApp.',
    '/menu'
  );

  const [activeCategory, setActiveCategory] = useState<FilterValue>('all');
  const { orderSingleDish } = useWhatsAppOrdering();

  const countsByCategory = useMemo(() => {
    const counts: Record<FilterValue, number> = {
      all: menuDishes.length,
      meals: 0,
      rice: 0,
      grill: 0,
      'breads-curries': 0,
      rolls: 0,
    };
    for (const d of menuDishes) {
      counts[d.category] += 1;
    }
    return counts;
  }, []);

  const visibleDishes = useMemo(
    () =>
      activeCategory === 'all'
        ? menuDishes
        : menuDishes.filter((d) => d.category === activeCategory),
    [activeCategory]
  );

  return (
    <SiteLayout>
      <section className="bg-rice pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="mx-auto max-w-6xl px-4 md:px-10">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-brass-text">
                The Nine · Full Menu
              </p>
              <h1 className="mt-1 font-display text-[40px] leading-[1.06] text-ink md:text-[60px]">
                All nine dishes.
              </h1>
            </div>
            <p className="max-w-md font-sans text-sm text-smoke md:text-base">
              Filter by kitchen section, choose portions where available, and add to your hotel bill or send straight on WhatsApp.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            className="mt-6 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter dishes by category"
          >
            {CATEGORY_FILTERS.map((cat) => {
              const active = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`min-h-11 rounded-md border px-3.5 py-2 font-sans text-xs font-semibold transition-colors cursor-pointer md:text-sm ${
                    active
                      ? 'border-leaf bg-leaf text-white'
                      : 'border-ink/20 bg-rice-card text-ink hover:border-ink/45'
                  }`}
                >
                  {cat.label} ({countsByCategory[cat.value]})
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <JaaliDivider />
          </div>

          {/* Dish Grid */}
          <div
            className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 md:gap-6"
            aria-live="polite"
          >
            {visibleDishes.map((dish, idx) => (
              <DishCard
                key={dish.slug}
                dish={dish}
                showFullDetails
                revealIndex={idx}
                priority={idx === 0}
                onOrderDish={orderSingleDish}
              />
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
