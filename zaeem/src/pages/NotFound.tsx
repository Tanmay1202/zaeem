import { ArrowLeft, MessageCircle, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { useWhatsAppOrdering } from '../lib/useWhatsAppOrdering';
import { Button } from '../components/Button';
import { JaaliDivider } from '../components/JaaliDivider';
import { SiteLayout } from '../components/SiteLayout';

export default function NotFound() {
  useDocumentTitle(
    'Page Not Found — Zaeem',
    'This page does not exist. Explore Zaeem’s nine Malabar dishes or order on WhatsApp.',
    '/404'
  );

  const { orderGeneralWhatsApp } = useWhatsAppOrdering();

  return (
    <SiteLayout>
      <section className="bg-rice py-12 md:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-10">
          <div className="mx-auto flex w-44 flex-col items-center justify-center arch-mask border border-brass/45 bg-[#EAE2D3] px-6 py-8">
            <span className="font-display text-6xl leading-none text-brass-numeral md:text-7xl">
              404
            </span>
            <UtensilsCrossed className="mt-3 h-6 w-6 text-leaf" aria-hidden="true" />
          </div>

          <h1 className="mt-6 font-display text-[36px] leading-[1.1] text-ink md:text-[54px]">
            This plate isn&apos;t on The Nine.
          </h1>

          <p className="mx-auto mt-3 max-w-md font-sans text-base leading-relaxed text-smoke">
            Only nine dishes leave our kitchen — and this link isn&apos;t one of them. Head back to the menu or place an order directly.
          </p>

          <div className="mx-auto mt-7 max-w-md">
            <JaaliDivider />
          </div>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-ink/35 px-5 py-3 font-sans text-[15px] font-semibold text-ink transition-colors hover:border-ink hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/menu"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-leaf/40 bg-leaf/10 px-5 py-3 font-sans text-[15px] font-semibold text-leaf transition-colors hover:bg-leaf/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
            >
              Browse Full Menu
            </Link>
            <Button variant="primary" size="md" onClick={orderGeneralWhatsApp}>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
