"use client"

import { useLanguage } from "@/lib/language-context"

// Dec 10 2026: Botox(R) before/after gallery on /aesthetics. Gustavo confirmed the patients signed written consent.
// Photo pairs were cropped from the practice's own social graphics; the graphics' text, handles and phone numbers
// are not included. The eye masks on the crow's feet photos are kept fully intact.
// No names, no prices, no new claims.
type Shot = { src: string; srcSet?: string; w: number; h: number }
type Item = {
  key: string
  en: string
  es: string
  altEn: string
  altEs: string
  before: Shot
  after: Shot
}

const BASE = "/images/aesthetics/"
const ITEMS: Item[] = [
  {
    key: "crows-feet",
    en: "Crow's feet",
    es: "Patas de gallo",
    altEn: "Before and after Botox® treatment of crow's feet",
    altEs: "Antes y después del tratamiento con Botox® de las patas de gallo",
    before: { src: `${BASE}ba-crows-feet-before-472.webp`, w: 472, h: 650 },
    after: { src: `${BASE}ba-crows-feet-after-460.webp`, w: 460, h: 650 },
  },
  {
    key: "forehead-lines",
    en: "Forehead lines",
    es: "Líneas de la frente",
    altEn: "Before and after Botox® treatment of forehead lines",
    altEs: "Antes y después del tratamiento con Botox® de las líneas de la frente",
    before: {
      src: `${BASE}ba-forehead-lines-before-672.webp`,
      srcSet: `${BASE}ba-forehead-lines-before-480.webp 480w, ${BASE}ba-forehead-lines-before-672.webp 672w`,
      w: 672,
      h: 262,
    },
    after: {
      src: `${BASE}ba-forehead-lines-after-703.webp`,
      srcSet: `${BASE}ba-forehead-lines-after-480.webp 480w, ${BASE}ba-forehead-lines-after-703.webp 703w`,
      w: 703,
      h: 370,
    },
  },
  {
    key: "wrinkle-transformation",
    en: "Wrinkle transformation",
    es: "Transformación de arrugas",
    altEn: "Before and after Botox® treatment of forehead wrinkles",
    altEs: "Antes y después del tratamiento con Botox® de las arrugas de la frente",
    before: {
      src: `${BASE}ba-wrinkle-transformation-before-528.webp`,
      srcSet: `${BASE}ba-wrinkle-transformation-before-480.webp 480w, ${BASE}ba-wrinkle-transformation-before-528.webp 528w`,
      w: 528,
      h: 311,
    },
    after: {
      src: `${BASE}ba-wrinkle-transformation-after-528.webp`,
      srcSet: `${BASE}ba-wrinkle-transformation-after-480.webp 480w, ${BASE}ba-wrinkle-transformation-after-528.webp 528w`,
      w: 528,
      h: 311,
    },
  },
]

type Layout = "side" | "stack" | "responsive"

// Dec 10 2026 follow-up: larger photos. 1-up cards; each card is capped at the native pixel width of its
// crops so the photos are never upscaled (the crops are already at the originals' full resolution).
function Half({
  shot,
  label,
  alt,
  sizes,
  maxW,
}: { shot: Shot; label: string; alt: string; sizes?: string; maxW?: number }) {
  return (
    <div
      className="relative mx-auto w-full overflow-hidden rounded-lg"
      style={maxW ? { maxWidth: maxW } : undefined}
    >
      <img
        src={shot.src}
        srcSet={shot.srcSet}
        sizes={shot.srcSet ? sizes : undefined}
        width={shot.w}
        height={shot.h}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-auto w-full"
      />
      <span className="absolute left-2 top-2 rounded-full bg-[var(--pma-rose-deep)] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-white">
        {label}
      </span>
    </div>
  )
}

const LAYOUT: Record<string, { layout: Layout; cardMax: number; sizes?: string }> = {
  // Side by side from 640px up (each half up to 472/460 px); stacked on phones, capped at 460 px.
  "crows-feet": { layout: "responsive", cardMax: 964 },
  "forehead-lines": { layout: "stack", cardMax: 704, sizes: "(min-width: 736px) 672px, calc(100vw - 64px)" },
  "wrinkle-transformation": { layout: "stack", cardMax: 560, sizes: "(min-width: 592px) 528px, calc(100vw - 64px)" },
}

export function BeforeAfterGallery() {
  const { t } = useLanguage()
  return (
    <section id="before-after" className="scroll-mt-24" aria-labelledby="before-after-title">
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-16">
        <h2 id="before-after-title" className="text-3xl font-bold text-[var(--pma-rose-deep)]">
          {t("Before & After", "Antes y Después")}
        </h2>
        <ul className="mt-6 flex flex-col items-center gap-6">
          {ITEMS.map((it) => {
            const L = LAYOUT[it.key]
            const responsive = L.layout === "responsive"
            const pairClass = responsive
              ? "flex flex-col items-center gap-3 sm:grid sm:grid-cols-2 sm:items-start sm:gap-2"
              : "flex flex-col gap-3"
            return (
              <li
                key={it.key}
                className="flex w-full flex-col gap-3 rounded-xl border-2 border-[var(--pma-peach)] bg-white p-4"
                style={{ maxWidth: L.cardMax }}
              >
                <div className={pairClass} role="group" aria-label={t(it.altEn, it.altEs)}>
                  {/* Each half carries the pair description so screen readers hear the treated area once per photo. */}
                  {responsive ? (
                    <>
                      <div className="mx-auto w-full max-w-[460px] sm:max-w-none">
                        <Half shot={it.before} label={t("Before", "Antes")} alt={t(it.altEn, it.altEs)} />
                      </div>
                      <div className="mx-auto w-full max-w-[460px] sm:max-w-none">
                        <Half shot={it.after} label={t("After", "Después")} alt={t(it.altEn, it.altEs)} />
                      </div>
                    </>
                  ) : (
                    <>
                      <Half shot={it.before} label={t("Before", "Antes")} alt={t(it.altEn, it.altEs)} sizes={L.sizes} />
                      <Half shot={it.after} label={t("After", "Después")} alt={t(it.altEn, it.altEs)} sizes={L.sizes} />
                    </>
                  )}
                </div>
                <h3 className="text-center text-lg font-bold text-[var(--pma-rose-deep)]">{t(it.en, it.es)}</h3>
              </li>
            )
          })}
        </ul>
        <p className="mt-6 text-center text-sm italic text-[var(--pma-ink)]">
          {t("Individual results may vary.", "Los resultados individuales pueden variar.")}
        </p>
      </div>
    </section>
  )
}
