import { Camera, Flame, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IMAGE_WIDTHS, atmosphereAssets } from '../data/assets';
import { stringsMl } from '../data/strings-ml';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { useWhatsAppOrdering } from '../lib/useWhatsAppOrdering';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { JaaliDivider } from '../components/JaaliDivider';
import { SiteLayout } from '../components/SiteLayout';
import { VisitSection } from '../components/VisitSection';

export default function About() {
  useDocumentTitle(
    'Our Story — Zaeem',
    'The kitchen philosophy behind Zaeem’s nine dishes, location details, and how to order.',
    '/about'
  );

  const { orderGeneralWhatsApp } = useWhatsAppOrdering();

  return (
    <SiteLayout>
      {/* Story Intro + Kitchen Photo Placeholder */}
      <section className="border-b border-ink/10 bg-rice pt-8 pb-10 md:pt-12 md:pb-14">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 md:grid-cols-12 md:items-center md:gap-12 md:px-10">
          <div className="md:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-brass-text">
                Our Story
              </span>
              {stringsMl.storyEyebrow.text && (
                <span lang="ml" className="text-base leading-[1.6] text-leaf">
                  {stringsMl.storyEyebrow.text}
                </span>
              )}
              <Badge tone="chilli">OWNER-CONFIRM</Badge>
            </div>

            <h1 className="mt-2 font-display text-[40px] leading-[1.06] text-ink md:text-[60px]">
              Nine dishes, made with focus.
            </h1>

            <p className="mt-4 font-sans text-base leading-relaxed text-ink/85 md:text-[17px]">
              [Zaeem’s founding story, who started the kitchen, and what drives the menu will be placed here once confirmed directly by the owners — never guessed.]
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/menu"
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-ink/35 px-5 py-3 font-sans text-[15px] font-semibold text-ink transition-colors hover:border-ink hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Explore the full menu
              </Link>
              <Button variant="primary" size="md" onClick={orderGeneralWhatsApp}>
                Order on WhatsApp
              </Button>
            </div>
          </div>

          <div className="md:col-span-6">
            <div
              className="flex aspect-[3/2] w-full flex-col items-center justify-center rounded-lg border border-brass/40 bg-[#EAE2D3] p-6 text-center"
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

      {/* Kitchen Craft Pillars */}
      <section className="border-b border-ink/10 bg-rice py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4 md:px-10">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-brass-text">
            Why Nine
          </p>
          <h2 className="mt-1 font-display text-[32px] leading-[1.12] text-ink md:text-[48px]">
            A short menu on purpose.
          </h2>
          <div className="mt-4">
            <JaaliDivider />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {[
              {
                icon: UtensilsCrossed,
                title: 'Nine plates, zero filler',
                body: 'Every dish on the board earns its place — clay-pot rice meals, Malabar biriyani, flaky parotta, and wrapped shawarma.',
              },
              {
                icon: Flame,
                title: 'Charcoal & clay heat',
                body: 'From slow embers beneath Al-Faham chicken to seasoned chatti pots, each dish is served hot from its station.',
              },
              {
                icon: Camera,
                title: 'Direct WhatsApp ordering',
                body: 'No middleman menus — build your hotel bill slip on your phone and send it straight to the kitchen desk.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-ink/12 bg-rice-card p-5"
              >
                <item.icon className="h-5 w-5 text-leaf" aria-hidden="true" />
                <h3 className="mt-3 font-display text-2xl text-ink">{item.title}</h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-smoke">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          {/* 4 Kitchen Materials */}
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {atmosphereAssets.map((item) => {
              const basePath = `/images/atmosphere/${item.slug}`;
              const avifSrcSet = IMAGE_WIDTHS.map(w => `${basePath}-${w}.avif ${w}w`).join(', ');
              const webpSrcSet = IMAGE_WIDTHS.map(w => `${basePath}-${w}.webp ${w}w`).join(', ');
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-lg border border-brass/35 bg-[#EAE2D3]"
                >
                  <div className="aspect-[4/5] w-full">
                    {item.available ? (
                      <picture>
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
                    ) : (
                      <div
                        className="flex h-full w-full flex-col items-center justify-center p-3 text-center"
                        style={{
                          background:
                            item.slug === 'charcoal-grill'
                              ? 'radial-gradient(circle at 50% 42%, rgba(178, 58, 31, 0.25) 0%, #14110E 85%)'
                              : 'radial-gradient(circle at 50% 42%, rgba(47, 93, 58, 0.14) 0%, #EAE2D3 82%)',
                        }}
                      >
                        <span
                          className={`font-display text-lg ${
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
                          Photo pending
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <VisitSection />
    </SiteLayout>
  );
}
