/**
 * /dev/contact-sheet — Image Consistency Check Page
 *
 * Displays Hero (16:9 + 4:5), all 9 Dishes (4:5 + 3:2), and 4 Atmosphere slots (4:5 + 3:2)
 * side by side using AVIF + WebP srcsets where available, designed placeholder SVGs
 * for unconfirmed dishes (Pallikettu, Appam Kolichedi), and explicit blocked-status cards
 * when AI demo image generation capacity is exhausted.
 */
import { menuDishes } from '../data/menu';
import {
  IMAGE_WIDTHS,
  atmosphereAssets,
  dishAssetAvailability,
  heroAsset,
} from '../data/assets';
import './DevContactSheet.css';

function ResponsiveCrop({
  basePath,
  alt,
  available,
  ratioClass,
  ratioLabel,
  fallbackSvg,
  isDishPending = false,
}: {
  basePath: string;
  alt: string;
  available: boolean;
  ratioClass: 'crop-frame--4-5' | 'crop-frame--3-2' | 'crop-frame--16-9';
  ratioLabel: string;
  fallbackSvg?: string;
  isDishPending?: boolean;
}) {
  if (fallbackSvg) {
    return (
      <div>
        <div className="crop-slot__label">{ratioLabel}</div>
        <div className={`crop-frame ${ratioClass}`}>
          <img src={fallbackSvg} alt={alt} />
        </div>
      </div>
    );
  }

  if (!available) {
    return (
      <div>
        <div className="crop-slot__label">{ratioLabel}</div>
        <div className={`crop-frame ${ratioClass}`}>
          <div className="crop-frame__blocked">
            <strong>{isDishPending ? 'Photo Pending' : 'Quota Blocked (HTTP 429)'}</strong>
            <span>{basePath}-&#123;480,768,1200,1920&#125;.&#123;avif,webp&#125;</span>
          </div>
        </div>
      </div>
    );
  }

  const avifSrcSet = IMAGE_WIDTHS.map(w => `${basePath}-${w}.avif ${w}w`).join(', ');
  const webpSrcSet = IMAGE_WIDTHS.map(w => `${basePath}-${w}.webp ${w}w`).join(', ');

  return (
    <div>
      <div className="crop-slot__label">{ratioLabel}</div>
      <div className={`crop-frame ${ratioClass}`}>
        <picture>
          <source type="image/avif" srcSet={avifSrcSet} sizes="(max-width: 768px) 50vw, 25vw" />
          <source type="image/webp" srcSet={webpSrcSet} sizes="(max-width: 768px) 50vw, 25vw" />
          <img src={`${basePath}-768.webp`} alt={alt} loading="lazy" />
        </picture>
      </div>
    </div>
  );
}

export default function DevContactSheet() {
  return (
    <main className="contact-sheet">
      <header className="contact-sheet__header">
        <h1>Dev / Contact Sheet</h1>
        <p>
          Side-by-side image consistency check across Hero (16:9 &amp; 4:5), The Nine dishes (4:5 &amp; 3:2), and 4 Atmosphere slots (4:5 &amp; 3:2). Target export formats: AVIF + WebP at 480 / 768 / 1200 / 1920 widths.
        </p>
        <div className="contact-sheet__notice" role="status">
          <strong>Asset pipeline status:</strong> Hero, all 9 dishes (including Pallikettu &amp; Appam Kolichedi), and all 4 atmosphere slots are exported at <code>480 / 768 / 1200 / 1920</code> widths in AVIF &amp; WebP (marked <code>ai-demo</code> until replaced with Zaeem&apos;s own kitchen shoot or owner-approved).
        </div>
      </header>

      {/* 1. Hero image */}
      <section className="contact-sheet__section">
        <div className="contact-sheet__section-label">1. Hero Image — Signature Dish (16:9 Desktop / 4:5 Mobile)</div>
        <div className="contact-grid contact-grid--hero">
          <article className="contact-card">
            <div className="contact-card__head">
              <div>
                <h2 className="contact-card__title">{heroAsset.label}</h2>
              </div>
              <span
                className={`contact-card__badge ${
                  heroAsset.available ? 'contact-card__badge--ready' : 'contact-card__badge--blocked'
                }`}
              >
                {heroAsset.available ? heroAsset.source : 'HTTP 429 Blocked'}
              </span>
            </div>
            <div className="contact-card__crops">
              <ResponsiveCrop
                basePath={`/images/hero/${heroAsset.slug}`}
                alt={heroAsset.alt}
                available={heroAsset.available}
                ratioClass="crop-frame--16-9"
                ratioLabel="16:9 Desktop Hero"
              />
              <ResponsiveCrop
                basePath={`/images/hero/${heroAsset.slug}`}
                alt={heroAsset.alt}
                available={heroAsset.available}
                ratioClass="crop-frame--4-5"
                ratioLabel="4:5 Mobile Hero"
              />
            </div>
            <p className="contact-card__meta">
              <strong>Alt:</strong> {heroAsset.alt}
            </p>
            <p className="contact-card__prompt">
              <strong>Prompt:</strong> {heroAsset.prompt}
            </p>
          </article>
        </div>
      </section>

      {/* 2. The Nine dishes */}
      <section className="contact-sheet__section">
        <div className="contact-sheet__section-label">2. The Nine Dishes — 4:5 Card &amp; Mobile Crop vs 3:2 Desktop Crop</div>
        <div className="contact-grid">
          {menuDishes.map(dish => {
            const isSvgPlaceholder = dish.image.src.endsWith('.svg');
            const isAvailable = Boolean(dishAssetAvailability[dish.slug]);
            const badgeClass = isSvgPlaceholder
              ? 'contact-card__badge--placeholder'
              : isAvailable
                ? 'contact-card__badge--ready'
                : 'contact-card__badge--blocked';
            const badgeText = isSvgPlaceholder
              ? 'Placeholder · OWNER-CONFIRM'
              : isAvailable
                ? dish.image.source
                : 'HTTP 429 Blocked';

            return (
              <article className="contact-card" key={dish.slug}>
                <div className="contact-card__head">
                  <div>
                    <h2 className="contact-card__title">
                      {dish.id}. {dish.name}
                    </h2>
                    {dish.nameMl ? (
                      <div className="contact-card__ml" lang="ml">
                        {dish.nameMl}
                      </div>
                    ) : (
                      <div className="contact-card__meta" style={{ marginTop: 2, color: 'var(--chilli)' }}>
                        [OWNER-CONFIRM Malayalam name]
                      </div>
                    )}
                  </div>
                  <span className={`contact-card__badge ${badgeClass}`}>{badgeText}</span>
                </div>

                <div className="contact-card__crops">
                  <ResponsiveCrop
                    basePath={`/images/dishes/${dish.slug}`}
                    alt={dish.image.alt}
                    available={isAvailable}
                    ratioClass="crop-frame--4-5"
                    ratioLabel="4:5 Card / Mobile"
                    fallbackSvg={isSvgPlaceholder ? dish.image.src : undefined}
                    isDishPending={isSvgPlaceholder}
                  />
                  <ResponsiveCrop
                    basePath={`/images/dishes/${dish.slug}`}
                    alt={dish.image.alt}
                    available={isAvailable}
                    ratioClass="crop-frame--3-2"
                    ratioLabel="3:2 Desktop Chapter"
                    fallbackSvg={isSvgPlaceholder ? dish.image.src : undefined}
                    isDishPending={isSvgPlaceholder}
                  />
                </div>

                <p className="contact-card__meta">{dish.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Atmosphere images */}
      <section className="contact-sheet__section">
        <div className="contact-sheet__section-label">3. Atmosphere Images (4) — 4:5 &amp; 3:2 Crops</div>
        <div className="contact-grid">
          {atmosphereAssets.map(item => (
            <article className="contact-card" key={item.id}>
              <div className="contact-card__head">
                <h2 className="contact-card__title">{item.label}</h2>
                <span
                  className={`contact-card__badge ${
                    item.available ? 'contact-card__badge--ready' : 'contact-card__badge--blocked'
                  }`}
                >
                  {item.available ? item.source : 'HTTP 429 Blocked'}
                </span>
              </div>
              <div className="contact-card__crops">
                <ResponsiveCrop
                  basePath={`/images/atmosphere/${item.slug}`}
                  alt={item.alt}
                  available={item.available}
                  ratioClass="crop-frame--4-5"
                  ratioLabel="4:5 Crop"
                />
                <ResponsiveCrop
                  basePath={`/images/atmosphere/${item.slug}`}
                  alt={item.alt}
                  available={item.available}
                  ratioClass="crop-frame--3-2"
                  ratioLabel="3:2 Crop"
                />
              </div>
              <p className="contact-card__meta">
                <strong>Alt:</strong> {item.alt}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
