import { MapPin } from 'lucide-react';
import { IMAGE_WIDTHS, atmosphereAssets } from '../data/assets';
import { stringsMl } from '../data/strings-ml';
import { Button } from './Button';

const storyVessel = atmosphereAssets[3];

export function StorySection() {
  const basePath = `/images/atmosphere/${storyVessel.slug}`;
  const avifSrcSet = IMAGE_WIDTHS.map(w => `${basePath}-${w}.avif ${w}w`).join(', ');
  const webpSrcSet = IMAGE_WIDTHS.map(w => `${basePath}-${w}.webp ${w}w`).join(', ');

  return (
    <section id="story" className="border-b border-ink/10 bg-rice py-10 md:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 md:grid-cols-12 md:items-center md:gap-12 md:px-10">
        {/* Text column */}
        <div className="md:col-span-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-brass-text">
              Our Story
            </span>
            {stringsMl.storyEyebrow.text && (
              <span lang="ml" className="text-base leading-[1.6] text-leaf">
                {stringsMl.storyEyebrow.text}
              </span>
            )}
          </div>

          <h2 className="mt-2 font-display text-[32px] leading-[1.12] text-ink md:text-[48px]">
            Built around the kitchen table.
          </h2>

          <p className="mt-3 font-sans text-base leading-relaxed text-ink/85 md:text-[17px]">
            Zaeem keeps the board deliberate: nine Malabar and Arabian plates prepared to order — earthen chatti choru spreads, steamed pallikettu, leaf-seared appam pollichathu, charcoal Al-Faham, biriyani, ghee rice, and flaky parotta at Law Gate, Phagwara.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button variant="secondary" href="#visit" size="md">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Visit the kitchen</span>
            </Button>
          </div>
        </div>

        {/* Kitchen Craft Visual */}
        <div className="md:col-span-6">
          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg border border-brass/40 bg-[#EAE2D3]">
            <picture className="block h-full w-full">
              <source type="image/avif" srcSet={avifSrcSet} sizes="(max-width: 768px) 235px, 46vw" />
              <source type="image/webp" srcSet={webpSrcSet} sizes="(max-width: 768px) 235px, 46vw" />
              <img
                src={`${basePath}-768.webp`}
                alt={storyVessel.alt}
                width={768}
                height={512}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: storyVessel.objectPosition }}
                className="h-full w-full object-cover"
              />
            </picture>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 via-charcoal/40 to-transparent p-4 pt-12">
              <p className="font-display text-xl text-rice">
                Seasoned Clay Chatti &amp; Flame
              </p>
              <p className="mt-0.5 font-sans text-xs text-rice/85">
                Traditional earthen vessels and banana-leaf heat behind Zaeem&apos;s nine dishes
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
