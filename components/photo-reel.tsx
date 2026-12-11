"use client"

import { useEffect, useState } from "react"
import { Pause, Play } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

// "Community, Events & Friends" moving photo reel (Diana's Dec 10/11 photos).
// Seamless loop via a duplicated track translated by -50%. Pauses on hover, focus,
// or the pause button. With prefers-reduced-motion the reel does not auto-move and
// becomes a manually scrollable row instead.
const PHOTOS: { n: number; w: number; h: number; pos: string }[] = [
  { n: 1, w: 900, h: 600, pos: "40% 50%" },
  { n: 2, w: 603, h: 900, pos: "50% 30%" },
  { n: 3, w: 900, h: 597, pos: "50% 50%" },
  { n: 4, w: 900, h: 690, pos: "50% 40%" },
  { n: 5, w: 900, h: 690, pos: "50% 30%" },
  { n: 6, w: 726, h: 900, pos: "50% 30%" },
  { n: 7, w: 716, h: 900, pos: "50% 25%" },
  { n: 8, w: 675, h: 900, pos: "50% 25%" },
  { n: 9, w: 675, h: 900, pos: "50% 30%" },
  { n: 10, w: 574, h: 900, pos: "50% 40%" },
  { n: 11, w: 900, h: 675, pos: "60% 40%" },
  { n: 12, w: 675, h: 900, pos: "50% 30%" },
  { n: 13, w: 622, h: 900, pos: "50% 30%" },
  { n: 14, w: 675, h: 900, pos: "50% 25%" },
  { n: 15, w: 900, h: 675, pos: "50% 35%" },
  { n: 16, w: 675, h: 900, pos: "50% 25%" },
  { n: 17, w: 900, h: 675, pos: "50% 35%" },
  { n: 18, w: 900, h: 675, pos: "50% 40%" },
]

export function PhotoReel() {
  const { t } = useLanguage()
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  const alt = t("Dr. Paredes at a community event with friends", "El Dr. Paredes en un evento comunitario con amigos")

  const tile = (p: (typeof PHOTOS)[number], dup: boolean, key: string) => (
    <li
      key={key}
      aria-hidden={dup ? "true" : undefined}
      className="relative mr-3 aspect-[4/5] w-44 shrink-0 overflow-hidden rounded-xl border border-border bg-secondary shadow-sm sm:mr-4 sm:w-56 md:w-64"
    >
      <img
        src={`/images/reel/reel-${String(p.n).padStart(2, "0")}.webp`}
        width={p.w}
        height={p.h}
        alt={dup ? "" : alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: p.pos }}
      />
    </li>
  )

  return (
    <section id="community" className="scroll-mt-24 bg-secondary/40" aria-labelledby="community-title">
      <div className="mx-auto max-w-6xl px-4 pt-14 md:pt-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="community-title" className="text-3xl font-bold text-brand-navy">
            {t("Community, Events & Friends", "Comunidad, Eventos y Amigos")}
          </h2>
          {!reduced && (
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              aria-pressed={paused}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-navy/30 bg-background px-4 py-2 text-sm font-semibold text-brand-navy hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
            >
              {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
              {paused ? t("Play photo reel", "Reproducir galería") : t("Pause photo reel", "Pausar galería")}
            </button>
          )}
        </div>
      </div>
      <div
        className={`photo-reel group relative mt-6 pb-14 md:pb-16 ${reduced ? "overflow-x-auto" : "overflow-hidden"}`}
        data-paused={paused ? "true" : "false"}
        tabIndex={reduced ? 0 : undefined}
        role="region"
        aria-label={t("Photo reel", "Galería de fotos")}
      >
        <ul className={`flex w-max ${reduced ? "px-4" : "photo-reel-track"}`}>
          {PHOTOS.map((p) => tile(p, false, `a${p.n}`))}
          {!reduced && PHOTOS.map((p) => tile(p, true, `b${p.n}`))}
        </ul>
      </div>
    </section>
  )
}
