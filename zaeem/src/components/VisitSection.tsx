import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { Badge } from './Badge';
import { Button } from './Button';

export function VisitSection() {
  return (
    <section id="visit" className="border-b border-ink/10 bg-rice py-10 md:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 md:grid-cols-12 md:items-center md:gap-10 md:px-10">
        {/* Location & Hours */}
        <div className="md:col-span-6">
          <div className="flex items-center gap-2">
            <span className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-brass-text">
              Visit Zaeem
            </span>
            <Badge tone="chilli">OWNER-CONFIRM</Badge>
          </div>

          <h2 className="mt-1.5 font-display text-[32px] leading-[1.12] text-ink md:text-[48px]">
            Find our kitchen.
          </h2>

          <dl className="mt-4 space-y-3 font-sans text-sm text-ink/85 md:text-base">
            <div>
              <dt className="flex items-center gap-2 font-semibold text-ink">
                <MapPin className="h-4 w-4 shrink-0 text-chilli" aria-hidden="true" />
                <span>Address</span>
              </dt>
              <dd className="pl-6 text-smoke">
                [Full street address &amp; landmark · OWNER-CONFIRM]
              </dd>
            </div>

            <div>
              <dt className="flex items-center gap-2 font-semibold text-ink">
                <Clock className="h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                <span>Opening Hours</span>
              </dt>
              <dd className="pl-6 text-smoke">[Daily service hours · OWNER-CONFIRM]</dd>
            </div>

            <div>
              <dt className="flex items-center gap-2 font-semibold text-ink">
                <Phone className="h-4 w-4 shrink-0 text-brass-numeral" aria-hidden="true" />
                <span>Phone / Parcel Desk</span>
              </dt>
              <dd className="pl-6 text-smoke">[Phone number · OWNER-CONFIRM]</dd>
            </div>
          </dl>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={() => console.log('[Zaeem] Tap to call clicked — OWNER-CONFIRM')}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Tap to call</span>
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => console.log('[Zaeem] Get directions clicked — OWNER-CONFIRM')}
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              <span>Get directions</span>
            </Button>
          </div>
        </div>

        {/* Map Embed Placeholder */}
        <div className="md:col-span-6">
          <div
            className="flex h-[220px] md:h-[280px] w-full flex-col items-center justify-center rounded-lg border border-brass/40 bg-[#EAE2D3] p-6 text-center"
            role="region"
            aria-label="Google Maps location embed placeholder"
          >
            <MapPin className="h-7 w-7 text-chilli" aria-hidden="true" />
            <p className="mt-2 font-display text-2xl text-ink">
              Google Maps Embed
            </p>
            <p className="mt-1 max-w-xs font-sans text-xs text-smoke">
              Verified Google Maps pin &amp; directions link pending owner confirmation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
