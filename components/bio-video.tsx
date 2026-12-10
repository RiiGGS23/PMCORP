"use client"

import { useEffect, useRef } from "react"
import { useLanguage } from "@/lib/language-context"

// Doctor bio video (DOHC production, 4:05, English). Approved for use by Gustavo, Dec 10 2026.
// Replaces the "Pending: video not received yet" box in the About page "Meet Dr. Paredes" bio section.
// Native <video>: no autoplay, controls, preload="metadata", playsInline, 720p H.264 file in public/videos/.
// Captions: English WebVTT (captions) + Spanish WebVTT (subtitles, same timings).
// Spanish captions are a translation and are PENDING DIANA'S PROOFREAD (see NOTE in doctor-bio-es.vtt).
// On the Spanish page the Spanish track is shown; on the English page the English captions are shown.
export function BioVideo() {
  const { lang, t } = useLanguage()
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const apply = () => {
      const tracks = video.textTracks
      for (let i = 0; i < tracks.length; i++) {
        const tr = tracks[i]
        tr.mode = tr.language === lang ? "showing" : "disabled"
      }
    }
    apply()
    video.textTracks.addEventListener?.("addtrack", apply)
    video.addEventListener("loadedmetadata", apply)
    return () => {
      video.textTracks.removeEventListener?.("addtrack", apply)
      video.removeEventListener("loadedmetadata", apply)
    }
  }, [lang])

  return (
    <figure className="flex w-full flex-col gap-2">
      <figcaption className="text-sm font-semibold text-brand-navy">
        {t("A short video from Desert Oasis Healthcare", "Un breve video de Desert Oasis Healthcare")}
      </figcaption>
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black shadow-lg">
        <video
          ref={ref}
          className="absolute inset-0 h-full w-full"
          controls
          preload="metadata"
          playsInline
          poster="/videos/doctor-bio-poster.webp"
          aria-label={t("Dr. Gustavo Paredes bio video", "Video biográfico del Dr. Gustavo Paredes")}
        >
          <source src="/videos/doctor-bio-720.mp4" type="video/mp4" />
          <track
            kind="captions"
            srcLang="en"
            label="English"
            src="/captions/doctor-bio-en.vtt"
            default={lang === "en"}
          />
          {/* Spanish subtitles: translation pending Diana's proofread. */}
          <track
            kind="subtitles"
            srcLang="es"
            label="Español"
            src="/captions/doctor-bio-es.vtt"
            default={lang === "es"}
          />
          {t("Your browser does not support embedded video.", "Su navegador no admite video integrado.")}
        </video>
      </div>
    </figure>
  )
}
