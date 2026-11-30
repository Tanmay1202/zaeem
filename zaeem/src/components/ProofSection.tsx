import { Flame, MessageCircle, UtensilsCrossed } from 'lucide-react';
import { IMAGE_WIDTHS, atmosphereAssets } from '../data/assets';
import { useReveal } from '../lib/useReveal';

export function ProofSection() {
  const reveal = useReveal();
  return (
    <section id="proof" className="border-b border-ink/10 bg-rice py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-brass-text">
              Kitchen Craft
            </span>
            <h2 className="mt-1.5 font-display text-[32px] leading-[1.12] text-ink md:text-[48px]">
              Word from the kitchen.
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start rounded-md border border-ink/15 bg-rice-card px-4 py-2.5">
            <MessageCircle className="h-5 w-5 text-leaf" aria-hidden="true" />
            <div>
              <p className="font-sans text-sm font-semibold text-ink">
                Parcel · Dine-in · Delivery
              </p>
              <p className="font-sans text-xs text-smoke">
                Cooked fresh and confirmed straight on WhatsApp
              </p>
            </div>
          </div>
        </div>

        {/* Honest Kitchen Commitments — zero fabricated quotes */}
        <div ref={reveal.ref} className={`mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 ${reveal.revealClass}`}>
          <div className="flex flex-col justify-between rounded-lg border border-ink/12 bg-rice-card p-5">
            <div>
              <UtensilsCrossed className="h-5 w-5 text-brass-numeral" aria-hidden="true" />
              <p className="mt-3 font-sans text-sm leading-relaxed text-ink/85 md:text-base">
                Every portion is prepared from Zaeem&apos;s nine core Malabar and Arabian stations — earthen clay chatti meals, steamed banana-leaf parcels, layered biriyani, and hand-torn parotta.
              </p>
            </div>
            <p className="mt-4 flex items-center justify-between border-t border-ink/10 pt-3 font-sans text-xs text-smoke">
              <span>Malabar Kitchen Tradition</span>
              <span className="font-semibold text-leaf">Fresh Daily</span>
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-ink/12 bg-rice-card p-5">
            <div>
              <Flame className="h-5 w-5 text-chilli" aria-hidden="true" />
              <p className="mt-3 font-sans text-sm leading-relaxed text-ink/85 md:text-base">
                Charcoal embers for smoky Al-Faham grill, banana leaves seared hot for Pallikettu and Appam Pollichathu, and direct WhatsApp confirmation for every parcel or dine-in order.
              </p>
            </div>
            <p className="mt-4 flex items-center justify-between border-t border-ink/10 pt-3 font-sans text-xs text-smoke">
              <span>Live Charcoal &amp; Leaf Stations</span>
              <span className="font-semibold text-leaf">Nine Signature Dishes</span>
            </p>
          </div>
        </div>

        {/* Atmosphere Strip (4 Malabar visual cues) */}
        <div className="mt-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-sans text-xs font-bold uppercase tracking-[0.1em] text-smoke">
              Inside the kitchen &amp; craft
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {atmosphereAssets.map((item) => {
              const basePath = `/images/atmosphere/${item.slug}`;
              const avifSrcSet = IMAGE_WIDTHS.map(w => `${basePath}-${w}.avif ${w}w`).join(', ');
              const webpSrcSet = IMAGE_WIDTHS.map(w => `${basePath}-${w}.webp ${w}w`).join(', ');

              return (
                <div
                  key={item.id}
                  className="relative overflow-hidden rounded-lg border border-brass/35 bg-[#EAE2D3]"
                >
                  <div className="aspect-[4/5] w-full">
                    <div className="relative h-full w-full">
                      <picture className="block h-full w-full">
                        <source type="image/avif" srcSet={avifSrcSet} sizes="(max-width: 768px) 46vw, 23vw" />
                        <source type="image/webp" srcSet={webpSrcSet} sizes="(max-width: 768px) 46vw, 23vw" />
                        <img
                          src={`${basePath}-768.webp`}
                          alt={item.alt}
                          width={768}
                          height={960}
                          loading="lazy"
                          style={{ objectPosition: item.objectPosition }}
                          className="h-full w-full object-cover"
                        />
                      </picture>
                      {/* Dark scrim ensures AA contrast for overlaid label over any photo */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 via-charcoal/45 to-transparent p-3 pt-10">
                        <span className="font-display text-lg text-rice">{item.label}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
