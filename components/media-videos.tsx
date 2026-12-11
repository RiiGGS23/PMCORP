"use client"

import { useLanguage } from "@/lib/language-context"

// Dec 10 2026: three DOHC "Viviendo Sano" Spanish health-tip videos with Dr. Paredes, sent by Gustavo.
// Native <video>: controls, preload="metadata", playsInline, poster, no autoplay. No captions for now.
// Files: public/videos/viviendo-sano-{1,2,3}.mp4 (720p H.264/AAC, faststart) plus WebP posters.
const VIDEOS = [
  {
    n: 1,
    en: "Back-to-school vaccines and flu season",
    es: "Vacunas para el regreso a clases y la temporada de gripe",
  },
  {
    n: 2,
    en: "Medicare Open Enrollment, October 15 to December 7",
    es: "Inscripción abierta de Medicare, del 15 de octubre al 7 de diciembre",
  },
  {
    n: 3,
    en: "Breast Cancer Awareness Month",
    es: "Mes de concientización sobre el cáncer de mama",
  },
]

export function MediaVideos() {
  const { t } = useLanguage()
  return (
    <div className="mt-6">
      <h3 className="text-lg font-bold text-brand-navy">
        {t(
          "Viviendo Sano health tips with Dr. Paredes (in Spanish), with Desert Oasis Healthcare",
          "Consejos de salud Viviendo Sano con el Dr. Paredes, con Desert Oasis Healthcare"
        )}
      </h3>
      <ul className="mt-4 grid gap-6 md:grid-cols-3">
        {VIDEOS.map((v) => (
          <li key={v.n} className="flex flex-col gap-2">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black shadow-lg">
              <video
                className="absolute inset-0 h-full w-full"
                controls
                preload="metadata"
                playsInline
                poster={`/videos/viviendo-sano-${v.n}-poster.webp`}
                aria-label={t(`${v.en} (video in Spanish)`, `${v.es} (video en español)`)}
              >
                <source src={`/videos/viviendo-sano-${v.n}.mp4`} type="video/mp4" />
              </video>
            </div>
            <p className="text-sm font-semibold text-brand-navy">{t(v.en, v.es)}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
