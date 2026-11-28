/**
 * /dev/type — Type Specimen & Mallu-Arab Editorial Component Check
 *
 * Dev-only route showing:
 * - Fonts loaded per BRIEF section 8 (Instrument Serif, Manrope, Manjari, Noto Serif Malayalam, Chilanka)
 * - Logo lockup: "Zaeem" + Malayalam signboard placeholder (OWNER-CONFIRM)
 * - Bilingual dish-name lockup for all 9 dishes on light (--rice) & dark (--charcoal)
 * - Three-size Malayalam conjunct & chillu rendering check
 * - One dish chapter with arched image mask + jaali divider band
 */
import '@fontsource/noto-serif-malayalam/latin-400.css'
import '@fontsource/noto-serif-malayalam/malayalam-400.css'
import '@fontsource/chilanka/malayalam-400.css'
import './DevType.css'

const uiMalayalamStrings: { key: string; label: string; ml: string }[] = [
  { key: 'heroTagline', label: 'Hero tagline (approved)', ml: 'വയറും മനസ്സും നിറയും' },
  { key: 'badgeFresh', label: 'Fresh badge (draft)', ml: 'ചൂടോടെ' },
  { key: 'storyEyebrow', label: 'Story eyebrow (draft)', ml: 'നമ്മുടെ കഥ' },
]

/* ---- All nine dishes from BRIEF.md section 8 ---- */
const dishes: { num: string; en: string; ml: string | null; note?: string }[] = [
  { num: '01', en: 'Al-Faham Chicken',         ml: 'അൽഫാം ചിക്കൻ' },
  { num: '02', en: 'Chicken Curry Parotta',     ml: 'ചിക്കൻ കറി & പൊറോട്ട' },
  { num: '03', en: 'Ghee Rice Chicken',         ml: 'നെയ്ച്ചോറ് & ചിക്കൻ' },
  { num: '04', en: 'Chatti Choru',              ml: 'ചട്ടിച്ചോറ്' },
  { num: '05', en: 'Kerala Biriyani — Chicken', ml: 'കോഴി ബിരിയാണി' },
  { num: '06', en: 'Kerala Biriyani — Mutton',  ml: 'മട്ടൻ ബിരിയാണി' },
  { num: '07', en: 'Shawarma',                  ml: 'ഷവർമ' },
  { num: '08', en: 'Pallikettu',                ml: null, note: 'OWNER-CONFIRM' },
  { num: '09', en: 'Appam Kolichedi',           ml: null, note: 'OWNER-CONFIRM' },
]

function DishNameLockup({
  num,
  en,
  ml,
  note,
  sizeClass = '',
}: {
  num?: string
  en: string
  ml: string | null
  note?: string
  sizeClass?: string
}) {
  return (
    <div className={`dish-name-lockup ${sizeClass}`}>
      {num && <span className="dish-name-lockup__index">{num}</span>}
      <span className="dish-name-lockup__en">{en}</span>
      {ml ? (
        <span className="dish-name-lockup__ml" lang="ml">
          {ml}
        </span>
      ) : (
        <span className="dish-name-lockup__ml--placeholder">
          [{note ?? 'OWNER-CONFIRM'} — Malayalam name pending]
        </span>
      )}
    </div>
  )
}

function LogoLockup({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`logo-lockup-card ${dark ? 'logo-lockup-card--dark' : ''}`}>
      <div className="logo-lockup">
        <span className="logo-lockup__en">Zaeem</span>
        <span className="logo-lockup__sep" aria-hidden="true">·</span>
        <span className="logo-lockup__ml-placeholder">
          [Malayalam · OWNER-CONFIRM]
        </span>
      </div>
    </div>
  )
}

function ArchImagePlaceholder() {
  return (
    <div className="arch-image-container">
      <div className="arch-image-container__placeholder">
        <span className="arch-image-container__tag">Arched Image Mask · 4:5 mobile / 3:2 desktop</span>
        <span>Real Zaeem dish photograph goes here (Kerala Biriyani — Chicken)</span>
      </div>
    </div>
  )
}

function JaaliDivider() {
  return <div className="jaali-divider" role="separator" aria-hidden="true" />
}

function ColourSwatches() {
  const swatches = [
    { name: 'rice', hex: '#F6F1E7' },
    { name: 'ink', hex: '#1C1A17' },
    { name: 'chilli', hex: '#B23A1F' },
    { name: 'turmeric', hex: '#D9A21B' },
    { name: 'leaf', hex: '#2F5D3A' },
    { name: 'charcoal', hex: '#14110E' },
    { name: 'brass', hex: '#C9A84C' },
    { name: 'brass-text', hex: '#826212' },
  ]
  return (
    <div className="swatch-row">
      {swatches.map(s => (
        <div className="swatch" key={s.name}>
          <div className="swatch__color" style={{ background: s.hex }} />
          <div className="swatch__label">--{s.name}</div>
          <div className="swatch__hex">{s.hex}</div>
        </div>
      ))}
    </div>
  )
}

export default function TypeSpecimen() {
  return (
    <main className="dev-type">
      {/* Page header */}
      <header className="dev-type__header">
        <h1>Dev / Type Specimen</h1>
        <p>
          Zaeem — Mallu-Arab Editorial · Instrument Serif · Manrope · Manjari (preloaded woff2) · Noto Serif Malayalam · Chilanka
        </p>
      </header>

      {/* 1 — Logo lockup */}
      <section className="dev-type__section">
        <div className="dev-type__section-label">1. Logo Lockup — English + Malayalam Placeholder</div>
        <div className="logo-lockup-pair">
          <LogoLockup />
          <LogoLockup dark />
        </div>
      </section>

      {/* 2 — Colour palette */}
      <section className="dev-type__section">
        <div className="dev-type__section-label">2. Colour Tokens</div>
        <ColourSwatches />
      </section>

      {/* 3 — Type scale & font roles */}
      <section className="dev-type__section">
        <div className="dev-type__section-label">3. Type Scale (390px Mobile → 1440px Desktop)</div>

        <div className="type-scale-row">
          <div className="type-scale-row__label">--display-1 · Instrument Serif 400 · 40px → 72px</div>
          <div className="type-scale-row__sample--display-1">Nine dishes. One name.</div>
        </div>

        <div className="type-scale-row">
          <div className="type-scale-row__label">--display-2 · Instrument Serif 400 · 32px → 56px</div>
          <div className="type-scale-row__sample--display-2">The Nine</div>
        </div>

        <div className="type-scale-row">
          <div className="type-scale-row__label">--heading-1 · Instrument Serif 400 · 24px → 36px</div>
          <div className="type-scale-row__sample--heading-1">Chatti Choru</div>
        </div>

        <div className="type-scale-row">
          <div className="type-scale-row__label">--body · Manrope 400 · 16px → 18px</div>
          <div className="type-scale-row__sample--body">
            Arabian-style spiced chicken grilled slowly over charcoal, served hot from the grill — portions and sides pending owner confirmation.
          </div>
        </div>

        <div className="type-scale-row">
          <div className="type-scale-row__label">--label · Manrope 700 · 12px → 13px</div>
          <div className="type-scale-row__sample--label">THE NINE · CURATED MENU</div>
        </div>

        <div className="type-scale-row">
          <div className="type-scale-row__label">--price · Manrope 600 · 18px → 22px · tabular-nums</div>
          <div className="type-scale-row__sample--price">₹___ · Price on WhatsApp [OWNER-CONFIRM]</div>
        </div>

        <div className="type-scale-row">
          <div className="type-scale-row__label">--ml-display · Manjari 700 · 28px → 44px (Hero Tagline · Option A)</div>
          <div className="type-scale-row__sample--ml-display" lang="ml">വയറും മനസ്സും നിറയും</div>
        </div>

        <div className="type-scale-row">
          <div className="type-scale-row__label">Editorial Alternative · Noto Serif Malayalam 400 · 20px → 24px</div>
          <div className="type-scale-row__sample--ml-editorial ml-editorial" lang="ml">നമ്മുടെ കഥ · ചട്ടിച്ചോറ് · അൽഫാം ചിക്കൻ</div>
        </div>

        <div className="type-scale-row">
          <div className="type-scale-row__label">--ml-body · Manjari 400 · 16px → 18px</div>
          <div className="type-scale-row__sample--ml-body" lang="ml">നമ്മുടെ കഥ · ചൂടോടെ</div>
        </div>

        <div className="type-scale-row">
          <div className="type-scale-row__label">--ml-hand · Chilanka 400 · 16px (Bill / Cart Notes Only)</div>
          <div>
            <span className="type-scale-row__sample--ml-hand ml-hand" lang="ml">ചൂടോടെ</span>
            <span className="type-scale-row__sample--ml-hand-en"> · Your Zaeem bill</span>
          </div>
        </div>

        <div className="type-scale-row">
          <div className="type-scale-row__label">Malayalam Conjuncts &amp; Chillu Check — Every Draft String at 3 Sizes (13px / 20px / 32px)</div>
          <div className="ml-sizes-grid" data-testid="ml-three-size-grid">
            {[13, 20, 32].map((px) => (
              <div className="ml-size-row" key={px} style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
                <span className="ml-size-row__meta">
                  {px}px ({px === 13 ? 'mobile subtitle' : px === 20 ? 'desktop subtitle' : 'large display'})
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 18px', width: '100%' }}>
                  {[
                    ...uiMalayalamStrings.map((s) => ({ label: s.label, ml: s.ml })),
                    ...dishes.filter((d): d is { num: string; en: string; ml: string } => Boolean(d.ml)).map((d) => ({
                      label: d.en,
                      ml: d.ml,
                    })),
                  ].map((item) => (
                    <span
                      key={`${px}-${item.label}`}
                      lang="ml"
                      data-ml-sample="true"
                      style={{
                        fontFamily: 'var(--font-ml)',
                        fontSize: `${px}px`,
                        lineHeight: 1.65,
                        letterSpacing: '0px',
                        textTransform: 'none',
                        color: px === 32 ? 'var(--ink)' : 'var(--leaf)',
                      }}
                    >
                      {item.ml}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — Bilingual dish names on LIGHT background */}
      <section className="dev-type__section">
        <div className="dev-type__section-label">
          4. All Nine Bilingual Dish-Name Lockups — Light Background (--rice #F6F1E7)
        </div>
        <div className="dish-names-grid">
          {dishes.map(d => (
            <DishNameLockup key={d.en} num={d.num} en={d.en} ml={d.ml} note={d.note} />
          ))}
        </div>
      </section>

      {/* 5 — Bilingual dish names on DARK (charcoal) background */}
      <section className="dev-type__section dev-type__section--dark">
        <div className="dev-type__section-label">
          5. All Nine Bilingual Dish-Name Lockups — Charcoal Background (--charcoal #14110E)
        </div>
        <div className="dish-names-grid">
          {dishes.map(d => (
            <DishNameLockup key={`dark-${d.en}`} num={d.num} en={d.en} ml={d.ml} note={d.note} />
          ))}
        </div>
      </section>

      {/* 6 — Dish chapter demo with arched image mask + jaali divider band */}
      <section className="dev-type__section">
        <div className="dev-type__section-label">
          6. Sample Dish Chapter — Arched Image Mask + Jaali Divider Band (≤ 8% opacity)
        </div>
        <article className="dish-chapter">
          <div className="dish-chapter__number">01</div>
          <div className="dish-chapter__media">
            <ArchImagePlaceholder />
          </div>
          <div className="dish-chapter__content">
            <DishNameLockup en="Kerala Biriyani — Chicken" ml="കോഴി ബിരിയാണി" />
            <p className="dish-chapter__description">
              Malabar-style spiced chicken biriyani served steaming hot — rice type, sides, and portion pricing pending owner confirmation.
            </p>
            <div className="dish-chapter__price-row" role="group" aria-label="Portion variants">
              <button type="button" className="dish-chapter__variant dish-chapter__variant--active">
                Portion 1 · Price on WhatsApp
              </button>
              <button type="button" className="dish-chapter__variant">
                Portion 2 · OWNER-CONFIRM
              </button>
            </div>
            <div className="dish-chapter__actions">
              <button type="button" className="dish-chapter__wa-btn">Order this on WhatsApp</button>
              <button type="button" className="dish-chapter__add-btn">Add to bill</button>
            </div>
          </div>
        </article>
        <JaaliDivider />
      </section>

      {/* 7 — Dev footer note */}
      <section className="dev-type__section">
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'var(--smoke)' }}>
          Dev-only route (/dev/type) · All Malayalam strings are drafts pending owner confirmation · Prices and signboard name marked OWNER-CONFIRM
        </p>
      </section>
    </main>
  )
}
