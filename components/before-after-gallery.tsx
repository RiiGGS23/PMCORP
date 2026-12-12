"use client"

import { useLanguage } from "@/lib/language-context"

// Dec 10 2026: Botox(R) before/after gallery on /aesthetics. Gustavo confirmed the patients signed written consent.
// Photo pairs were cropped from the practice's own social graphics; the graphics' text, handles and phone numbers
// are not included. The eye masks on the crow's feet photos are kept fully intact.
// No names, no prices, no new claims.
type Shot = { src: string; srcSet?: string; w: number; h: number; pos: string }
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
    before: { src: `${BASE}ba-crows-feet-before-472.webp`, w: 472, h: 650, pos: "50% 60%" },
    after: { src: `${BASE}ba-crows-feet-after-460.webp`, w: 460, h: 650, pos: "50% 60%" },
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
      pos: "50% 50%",
    },
    after: {
      src: `${BASE}ba-forehead-lines-after-703.webp`,
      srcSet: `${BASE}ba-forehead-lines-after-480.webp 480w, ${BASE}ba-forehead-lines-after-703.webp 703w`,
      w: 703,
      h: 370,
      pos: "50% 60%",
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
      pos: "50% 55%",
    },
    after: {
      src: `${BASE}ba-wrinkle-transformation-after-528.webp`,
      srcSet: `${BASE}ba-wrinkle-transformation-after-480.webp 480w, ${BASE}ba-wrinkle-transformation-after-528.webp 528w`,
      w: 528,
      h: 311,
      pos: "50% 45%",
    },
  },
]

// Dec 10 2026 middle ground: 3 cards across on desktop, 1 per row on phones. Before stacked above After in
// every card. Each photo sits in an equal 4:3 frame with object-fit: cover; object-position keeps the crow's
// feet eye masks and the forehead lines in frame. Frames are never wider than the crops' native pixels.
function Half({ shot, label, alt }: { shot: Shot; label: string; alt: string }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
      <img
        src={shot.src}
        srcSet={shot.srcSet}
        sizes={shot.srcSet ? "(min-width: 768px) 310px, 90vw" : undefined}
        width={shot.w}
        height={shot.h}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: shot.pos }}
      />
      <span className="absolute left-2 top-2 rounded-full bg-[var(--pma-rose-deep)] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-white">
        {label}
      </span>
    </div>
  )
}

export function BeforeAfterGallery() {
  const { t } = useLanguage()
  return (
    <section id="before-after" className="scroll-mt-24" aria-labelledby="before-after-title">
      <div className="mx-auto max-w-[1100px] px-4 py-14 md:py-16">
        <h2 id="before-after-title" className="text-3xl font-bold text-[var(--pma-rose-deep)]">
          {t("Before & After", "Antes y Después")}
        </h2>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {ITEMS.map((it) => (
            <li
              key={it.key}
              className="flex flex-col gap-3 rounded-xl border-2 border-[var(--pma-peach)] bg-white p-4"
            >
              <div className="flex flex-col gap-3" role="group" aria-label={t(it.altEn, it.altEs)}>
                {/* Each half carries the pair description so screen readers hear the treated area once per photo. */}
                <Half shot={it.before} label={t("Before", "Antes")} alt={t(it.altEn, it.altEs)} />
                <Half shot={it.after} label={t("After", "Después")} alt={t(it.altEn, it.altEs)} />
              </div>
              <h3 className="text-center text-lg font-bold text-[var(--pma-rose-deep)]">{t(it.en, it.es)}</h3>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-sm italic text-[var(--pma-ink)]">
          {t("Individual results may vary.", "Los resultados individuales pueden variar.")}
        </p>
      </div>
    </section>
  )
}
