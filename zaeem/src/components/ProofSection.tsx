import { ExternalLink, Quote, Sparkles, Star } from 'lucide-react';
import { IMAGE_WIDTHS, atmosphereAssets } from '../data/assets';
import { useReveal } from '../lib/useReveal';
import { Badge } from './Badge';
import { Button } from './Button';

export function ProofSection() {
  const reveal = useReveal();
  return (
    <section id="proof" className="border-b border-ink/10 bg-rice py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        {/* Header + Real Rating Placeholder */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-brass-text">
                From Guests
              </span>
              <Badge tone="chilli">OWNER-CONFIRM</Badge>
            </div>
            <h2 className="mt-1.5 font-display text-[32px] leading-[1.12] text-ink md:text-[48px]">
              Word from the tables.
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start rounded-md border border-ink/15 bg-rice-card px-4 py-2.5">
            <Star className="h-5 w-5 text-brass-numeral" aria-hidden="true" />
            <div>
              <p className="font-sans text-sm font-semibold text-ink">
                Google Rating · [OWNER-CONFIRM]
              </p>
              <p className="font-sans text-xs text-smoke">
                Verified count &amp; verbatim reviews pending owner OK
              </p>
            </div>
          </div>
        </div>

        {/* Review Placeholders — zero fabricated names or quotes */}
        <div ref={reveal.ref} className={`mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 ${reveal.revealClass}`}>
          {[1, 2].map((slot) => (
            <blockquote
              key={slot}
              className="flex flex-col justify-between rounded-lg border border-ink/12 bg-rice-card p-5"
            >
              <div>
                <Quote className="h-5 w-5 text-brass-numeral" aria-hidden="true" />
                <p className="mt-3 font-sans text-sm leading-relaxed text-ink/80 md:text-base">
                  [Verbatim Google review #{slot} will appear here once approved directly by Zaeem&apos;s owners.]
                </p>
              </div>
              <footer className="mt-4 flex items-center justify-between border-t border-ink/10 pt-3 font-sans text-xs text-smoke">
                <span>Guest name · OWNER-CONFIRM</span>
                <span className="font-semibold text-leaf">Google Review</span>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Atmosphere Strip (4 Malabar visual cues) + Instagram CTA */}
        <div className="mt-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-sans text-xs font-bold uppercase tracking-[0.1em] text-smoke">
              Inside the kitchen &amp; craft
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => console.log('[Zaeem] Instagram link clicked — OWNER-CONFIRM')}
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>@zaeem · Instagram (OWNER-CONFIRM)</span>
            </Button>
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
                    {item.available ? (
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
                    ) : (
                      <div
                        className="flex h-full w-full flex-col items-center justify-center p-3 text-center"
                        style={{
                          background:
                            item.slug === 'charcoal-grill'
                              ? 'radial-gradient(circle at 50% 42%, rgba(178, 58, 31, 0.25) 0%, #14110E 85%)'
                              : 'radial-gradient(circle at 50% 42%, rgba(47, 93, 58, 0.14) 0%, #EAE2D3 82%)',
                        }}
                        role="img"
                        aria-label={item.alt}
                      >
                        <Sparkles
                          className={`h-5 w-5 ${
                            item.slug === 'charcoal-grill' ? 'text-brass' : 'text-leaf'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`mt-2 font-display text-lg ${
                            item.slug === 'charcoal-grill' ? 'text-rice' : 'text-ink'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span
                          className={`mt-1 font-sans text-[11px] ${
                            item.slug === 'charcoal-grill' ? 'text-rice/80' : 'text-smoke'
                          }`}
                        >
                          Atmosphere photo pending
                        </span>
                      </div>
                    )}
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
