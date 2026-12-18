import { MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PHONE_DISPLAY } from '../config';
import { stringsMl } from '../data/strings-ml';
import { Button } from './Button';

export function Footer({ onOrderWhatsApp }: { onOrderWhatsApp: () => void }) {
  const logoMl = stringsMl.logo.text;

  return (
    <footer className="border-t border-ink/10 bg-rice py-10 md:py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 text-center md:px-10">
        <Link
          to="/"
          className="inline-flex min-h-11 flex-wrap items-baseline justify-center gap-2.5 px-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli"
        >
          <span className="font-display text-4xl leading-none text-ink">Zaeem</span>
          {logoMl ? (
            <span lang="ml" className="text-lg leading-[1.6] text-leaf">
              {logoMl}
            </span>
          ) : (
            <span className="rounded-sm border border-dashed border-chilli/50 px-2 py-0.5 font-sans text-[11px] font-semibold text-chilli">
              [Malayalam signboard script · OWNER-CONFIRM]
            </span>
          )}
        </Link>

        <p className="max-w-md font-sans text-sm text-smoke">
          Nine signature dishes, prepared fresh. Estimates shown online — Zaeem confirms every order on WhatsApp.
        </p>

        <Button variant="primary" size="md" onClick={onOrderWhatsApp} className="w-full max-w-xs">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Order on WhatsApp</span>
        </Button>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap justify-center gap-2 font-sans text-xs font-semibold text-ink/80"
        >
          <Link to="/" className="inline-flex min-h-11 items-center px-3 hover:text-chilli">
            Home
          </Link>
          <Link to="/menu" className="inline-flex min-h-11 items-center px-3 hover:text-chilli">
            Full Menu
          </Link>
          <Link to="/about" className="inline-flex min-h-11 items-center px-3 hover:text-chilli">
            Our Story
          </Link>
          <Link to="/#visit" className="inline-flex min-h-11 items-center px-3 hover:text-chilli">
            Visit
          </Link>
        </nav>

        <p className="font-sans text-[11px] text-smoke/80">
          Zaeem · Malabar Kitchen &amp; Grill · Law Gate, Phagwara · {PHONE_DISPLAY}
        </p>
      </div>
    </footer>
  );
}
