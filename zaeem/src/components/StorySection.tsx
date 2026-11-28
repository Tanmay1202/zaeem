import { Camera, MapPin } from 'lucide-react';
import { stringsMl } from '../data/strings-ml';
import { Badge } from './Badge';
import { Button } from './Button';

export function StorySection() {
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
            <Badge tone="chilli">OWNER-CONFIRM</Badge>
          </div>

          <h2 className="mt-2 font-display text-[32px] leading-[1.12] text-ink md:text-[48px]">
            Built around the kitchen table.
          </h2>

          <p className="mt-3 font-sans text-base leading-relaxed text-ink/85 md:text-[17px]">
            [Who started Zaeem, when it opened, and what the kitchen is proudest of will go here once confirmed directly with the owners — no guessed history.]
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button variant="secondary" href="#visit" size="md">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Visit the kitchen</span>
            </Button>
          </div>
        </div>

        {/* Real Kitchen / Team Photo Slot (never AI-generated people) */}
        <div className="md:col-span-6">
          <div
            className="relative flex aspect-[3/2] w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-brass/40 bg-[#EAE2D3] p-6 text-center"
            role="img"
            aria-label="Zaeem kitchen and team photograph placeholder pending owner photos"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-brass-numeral/40 bg-rice/80 text-brass-numeral">
              <Camera className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="mt-3 font-display text-2xl text-ink">
              Kitchen &amp; Team Photograph
            </p>
            <p className="mt-1 max-w-xs font-sans text-xs text-smoke">
              Real Zaeem kitchen / owner photo goes here (never AI-generated people) · OWNER-CONFIRM
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
