import { MessageCircle, ReceiptText } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { stringsMl } from '../data/strings-ml';
import { Button } from './Button';

export function Header({
  billCount,
  onOpenBill,
  onOrderWhatsApp,
}: {
  billCount: number;
  onOpenBill: () => void;
  onOrderWhatsApp: () => void;
}) {
  const { pathname } = useLocation();
  const logoMl = stringsMl.logo.text;

  const navLinkClass = (active: boolean) =>
    `inline-flex min-h-11 items-center px-2 font-sans text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli ${
      active ? 'text-chilli font-semibold' : 'text-ink/85 hover:text-chilli'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-rice/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-1 px-2.5 sm:px-5 md:h-[72px] md:px-10">
        {/* Logo Lockup */}
        <Link
          to="/"
          className="flex shrink-0 items-baseline gap-1 sm:gap-1.5 min-h-11 py-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli"
        >
          <span className="font-display text-[24px] leading-none text-ink sm:text-[28px] md:text-[34px]">
            Zaeem
          </span>
          {logoMl ? (
            <span lang="ml" className="text-[13px] leading-[1.6] text-leaf sm:text-[15px] md:text-lg">
              {logoMl}
            </span>
          ) : (
            <span
              className="hidden sm:inline-block rounded-sm border border-dashed border-chilli/50 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-chilli"
              title="Exact Malayalam spelling from restaurant board — OWNER-CONFIRM"
            >
              [ML · OWNER-CONFIRM]
            </span>
          )}
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-3 md:flex">
          <Link to="/menu" className={navLinkClass(pathname === '/menu')}>
            Menu
          </Link>
          <Link to="/about" className={navLinkClass(pathname === '/about')}>
            Story
          </Link>
          <Link to="/#visit" className={navLinkClass(false)}>
            Visit
          </Link>
        </nav>

        {/* Actions: Mobile compact nav + Bill + WhatsApp */}
        <div className="flex shrink-0 items-center gap-0.5 sm:gap-2">
          <Link
            to="/menu"
            className={`inline-flex min-h-11 min-w-11 items-center justify-center px-1 font-sans text-xs font-semibold md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli ${
              pathname === '/menu' ? 'text-chilli' : 'text-ink/85 hover:text-chilli'
            }`}
          >
            Menu
          </Link>
          <Link
            to="/about"
            className={`inline-flex min-h-11 min-w-11 items-center justify-center px-1 font-sans text-xs font-semibold md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli ${
              pathname === '/about' ? 'text-chilli' : 'text-ink/85 hover:text-chilli'
            }`}
          >
            About
          </Link>

          <button
            type="button"
            onClick={onOpenBill}
            className="inline-flex min-h-11 items-center gap-1 rounded-md border border-ink/25 bg-rice-card px-2 sm:px-3 py-2 font-sans text-xs font-semibold text-ink transition-colors hover:border-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli md:gap-1.5 md:text-sm"
          >
            <ReceiptText className="h-4 w-4 text-leaf" aria-hidden="true" />
            <span>Bill</span>
            <span className="sr-only"> items:</span>
            <span
              className="inline-flex min-w-5 items-center justify-center rounded-full bg-ink px-1.5 py-0.5 text-[11px] font-bold text-rice tabular-nums"
              data-testid="header-bill-count"
            >
              {billCount}
            </span>
          </button>

          <Button
            variant="primary"
            size="sm"
            onClick={onOrderWhatsApp}
            className="gap-1.5 !px-2.5 sm:!px-3 md:!px-4"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Order on WhatsApp</span>
            <span className="sm:hidden">
              Order<span className="sr-only"> on WhatsApp</span>
            </span>
          </Button>
        </div>
      </div>
    </header>
  );
}
