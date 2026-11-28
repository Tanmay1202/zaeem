import { ArrowDown, MessageCircle, Star, UtensilsCrossed } from 'lucide-react';
import { IMAGE_WIDTHS, heroAsset } from '../data/assets';
import { stringsMl } from '../data/strings-ml';
import { Badge } from './Badge';
import { Button } from './Button';
import { ParallaxFrame } from './ParallaxFrame';

export function Hero({ onOrderWhatsApp }: { onOrderWhatsApp: () => void }) {
  const basePath = `/images/hero/${heroAsset.slug}`;
  const avifSrcSet = IMAGE_WIDTHS.map(w => `${basePath}-${w}.avif ${w}w`).join(', ');
  const webpSrcSet = IMAGE_WIDTHS.map(w => `${basePath}-${w}.webp ${w}w`).join(', ');

  return (
    <section id="top" className="border-b border-ink/10 bg-rice">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-4 pt-4 pb-6 md:grid-cols-12 md:items-center md:gap-10 md:px-10 md:py-12 lg:py-14">
        {/* Hero Dish Visual — appears first on mobile for immediate food-first impression */}
        <div className="order-1 md:order-2 md:col-span-7">
          <ParallaxFrame className="relative rounded-t-[48%_48%_0_0/32%_32%_0_0] md:rounded-md border border-brass/40 bg-charcoal aspect-[4/5] max-h-[350px] w-full mx-auto md:max-h-none md:aspect-[16/9]">
            {heroAsset.available ? (
              <div className="relative h-full w-full">
                <picture className="block h-full w-full">
                  <source
                    type="image/avif"
                    srcSet={avifSrcSet}
                    sizes="(max-width: 768px) 92vw, 58vw"
                  />
                  <source
                    type="image/webp"
                    srcSet={webpSrcSet}
                    sizes="(max-width: 768px) 92vw, 58vw"
                  />
                  <img
                    src={heroAsset.desktopSrc}
                    alt={heroAsset.alt}
                    width={1200}
                    height={675}
                    fetchPriority="high"
                    style={{ objectPosition: heroAsset.desktopObjectPosition }}
                    className="h-full w-full object-cover"
                  />
                </picture>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/20 to-transparent"
                />
              </div>
            ) : (
              <div
                className="relative flex h-full w-full flex-col justify-between p-5 pt-7 md:p-6 lg:p-8"
                style={{
                  background:
                    'radial-gradient(circle at 72% 48%, rgba(201, 168, 76, 0.24) 0%, rgba(58, 53, 48, 0.55) 45%, rgba(20, 17, 14, 0.98) 95%)',
                }}
                role="img"
                aria-label={heroAsset.alt}
              >
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <span className="rounded bg-charcoal/65 px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.12em] text-brass">
                    Signature Dish · 4:5 / 16:9
                  </span>
                </div>
                <div className="my-auto flex flex-col items-center lg:items-end lg:pr-6 text-center lg:text-right">
                  <div className="flex h-14 w-14 lg:h-24 lg:w-24 items-center justify-center rounded-full border border-brass/45 bg-charcoal/75 text-brass">
                    <UtensilsCrossed className="h-6 w-6 lg:h-8 lg:w-8" aria-hidden="true" />
                  </div>
                  <p className="mt-2.5 font-display text-xl text-rice lg:text-3xl">
                    Kerala Biriyani or Chatti Choru
                  </p>
                  <p className="mt-1 max-w-xs font-sans text-[11px] lg:text-xs text-rice/85">
                    Signature dish photograph pending owner shoot or demo image generation.
                  </p>
                </div>
                <div className="hidden lg:block font-sans text-[11px] text-rice/70">
                  Negative space on left reserved for overlay legibility
                </div>
              </div>
            )}
          </ParallaxFrame>
        </div>

        {/* Headline, Malayalam tagline, CTAs, Proof chip — rendered immediately for fast LCP */}
        <div className="order-2 md:order-1 md:col-span-5">
          <div className="mb-2 flex items-center gap-2">
            <Badge tone="brass">The Nine</Badge>
            <span className="font-sans text-xs font-semibold text-smoke">
              Malabar Kitchen &amp; Grill
            </span>
          </div>

          <h1 className="font-display text-[40px] leading-[1.06] text-ink md:text-[64px] lg:text-[72px] md:leading-[1.03]">
            Nine dishes.
            <br />
            One name.
          </h1>

          {stringsMl.heroTagline.text && (
            <p
              lang="ml"
              className="mt-2 text-[24px] leading-[1.6] text-leaf md:mt-3.5 md:text-[34px]"
            >
              {stringsMl.heroTagline.text}
            </p>
          )}

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3 md:mt-6">
            <Button variant="secondary" href="#the-nine" size="md">
              <span>View the menu</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button variant="primary" size="md" onClick={onOrderWhatsApp}>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </Button>
          </div>

          {/* Proof chip — OWNER-CONFIRM placeholder only */}
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-rice-card px-3 py-1.5 font-sans text-xs text-smoke">
            <Star className="h-3.5 w-3.5 text-brass-numeral" aria-hidden="true" />
            <span>Google rating &amp; reviews · </span>
            <span className="font-semibold text-chilli">OWNER-CONFIRM</span>
          </div>
        </div>
      </div>
    </section>
  );
}
