import { menuDishes } from '../data/menu';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { useWhatsAppOrdering } from '../lib/useWhatsAppOrdering';
import { AbundanceStrip } from '../components/AbundanceStrip';
import { DishChapter } from '../components/DishChapter';
import { Hero } from '../components/Hero';
import { JaaliDivider } from '../components/JaaliDivider';
import { ProofSection } from '../components/ProofSection';
import { SiteLayout } from '../components/SiteLayout';
import { StorySection } from '../components/StorySection';
import { VisitSection } from '../components/VisitSection';

export default function Home() {
  useDocumentTitle(
    'Zaeem — Nine signature dishes, Malabar kitchen & grill',
    'Order Zaeem’s nine Malabar and Arabian-style dishes directly on WhatsApp.',
    '/'
  );

  const { orderSingleDish, orderGeneralWhatsApp } = useWhatsAppOrdering();
  const firstDish = menuDishes[0];
  const restDishes = menuDishes.slice(1);

  return (
    <SiteLayout>
      <Hero onOrderWhatsApp={orderGeneralWhatsApp} />

      {/* The Nine Intro + Chapter 01 combined tightly so food is immediately visible in Screen 2 */}
      <section id="the-nine" aria-labelledby="the-nine-heading" className="bg-rice pt-6 md:pt-12">
        <div className="mx-auto max-w-6xl px-4 md:px-10">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-brass-text">
                The Nine
              </p>
              <h2
                id="the-nine-heading"
                className="mt-1 font-display text-[34px] leading-[1.08] text-ink md:text-[56px]"
              >
                Nine dishes. That&apos;s the whole menu.
              </h2>
            </div>
            <p className="max-w-sm font-sans text-sm text-smoke md:text-base">
              Cooked fresh daily — tap any dish to add to your bill or order straight on WhatsApp.
            </p>
          </div>
          <div className="mt-5">
            <JaaliDivider />
          </div>
        </div>

        {firstDish && (
          <DishChapter
            dish={firstDish}
            index={0}
            onOrderDishWhatsApp={orderSingleDish}
          />
        )}
      </section>

      {/* Remaining Dish Chapters (02–09; 04 Al-Faham renders full-bleed --charcoal) */}
      {restDishes.map((dish, idx) => (
        <DishChapter
          key={dish.id}
          dish={dish}
          index={idx + 1}
          onOrderDishWhatsApp={orderSingleDish}
        />
      ))}

      <div style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 650px' }}>
        <AbundanceStrip dishes={menuDishes} />
        <StorySection />
        <ProofSection />
        <VisitSection />
      </div>
    </SiteLayout>
  );
}
