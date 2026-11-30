import { useState } from 'react';
import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_E164, STORE_LOCATION } from '../config';
import { Button } from './Button';

export function VisitSection() {
  const [showInteractiveMap, setShowInteractiveMap] = useState(false);

  return (
    <section id="visit" className="border-b border-ink/10 bg-rice py-10 md:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 md:grid-cols-12 md:items-center md:gap-10 md:px-10">
        {/* Location & Hours */}
        <div className="md:col-span-6">
          <span className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-brass-text">
            Visit Zaeem
          </span>

          <h2 className="mt-1.5 font-display text-[32px] leading-[1.12] text-ink md:text-[48px]">
            Find our kitchen.
          </h2>

          <dl className="mt-4 space-y-3 font-sans text-sm text-ink/85 md:text-base">
            <div>
              <dt className="flex items-center gap-2 font-semibold text-ink">
                <MapPin className="h-4 w-4 shrink-0 text-chilli" aria-hidden="true" />
                <span>Location</span>
              </dt>
              <dd className="pl-6 text-ink">
                <span>{STORE_LOCATION.area}</span>
                <span className="mt-0.5 block font-sans text-xs text-smoke tabular-nums">
                  GPS: {STORE_LOCATION.dms}
                </span>
              </dd>
            </div>

            <div>
              <dt className="flex items-center gap-2 font-semibold text-ink">
                <Clock className="h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
                <span>Opening Hours</span>
              </dt>
              <dd className="pl-6 text-smoke">Daily kitchen service · Confirm timings on phone or WhatsApp</dd>
            </div>

            <div>
              <dt className="flex items-center gap-2 font-semibold text-ink">
                <Phone className="h-4 w-4 shrink-0 text-brass-numeral" aria-hidden="true" />
                <span>Phone / Parcel Desk</span>
              </dt>
              <dd className="pl-6 text-ink">
                <a
                  href={`tel:${PHONE_E164}`}
                  className="inline-flex min-h-11 items-center font-medium underline decoration-ink/30 underline-offset-4 hover:text-chilli focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli tabular-nums"
                >
                  {PHONE_DISPLAY}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
            <Button variant="primary" size="md" href={`tel:${PHONE_E164}`}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Tap to call</span>
            </Button>
            <Button
              variant="secondary"
              size="md"
              href={STORE_LOCATION.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              <span>Get directions</span>
            </Button>
          </div>
        </div>

        {/* Click-to-Load Interactive Google Map Card */}
        <div className="md:col-span-6">
          {showInteractiveMap ? (
            <div className="overflow-hidden rounded-lg border border-brass/40 bg-[#EAE2D3]">
              <iframe
                title={`Zaeem Kitchen location map — ${STORE_LOCATION.area}`}
                src={STORE_LOCATION.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[260px] w-full border-0 md:h-[300px]"
              />
            </div>
          ) : (
            <div
              className="flex h-[240px] md:h-[280px] w-full flex-col items-center justify-center rounded-lg border border-brass/40 bg-[#EAE2D3] p-6 text-center"
              role="region"
              aria-label={`Zaeem Kitchen map preview — ${STORE_LOCATION.area}`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-chilli/30 bg-rice text-chilli">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-2.5 font-display text-2xl text-ink">
                {STORE_LOCATION.area}
              </p>
              <p className="mt-1 font-sans text-xs font-medium text-smoke tabular-nums">
                {STORE_LOCATION.dms}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowInteractiveMap(true)}
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Load interactive map</span>
                </Button>
                <a
                  href={STORE_LOCATION.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-3 font-sans text-xs font-semibold text-chilli underline underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chilli"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
