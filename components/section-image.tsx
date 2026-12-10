"use client"

import Image from "next/image"
import { ImageOff } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

// Review-only image block. `stockComp` marks an iStock watermarked comp image used for
// layout review only; Diana licenses the final image herself (no license bought by us).
// `pendingEn/pendingEs` renders a neutral placeholder instead of a photo.
export function SectionImage({
  src,
  alt,
  stockComp = false,
  pendingEn,
  pendingEs,
  className = "",
  aspect = "aspect-[3/2]",
  objectPosition = "center",
  sizes = "(min-width: 768px) 40vw, 100vw",
}: {
  src?: string
  alt?: string
  stockComp?: boolean
  pendingEn?: string
  pendingEs?: string
  className?: string
  aspect?: string
  objectPosition?: string
  sizes?: string
}) {
  const { t } = useLanguage()
  if (!src) {
    return (
      <div
        data-review-placeholder="true"
        className={`flex ${aspect} w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-amber-500/70 bg-amber-50 p-4 text-center text-amber-900 ${className}`}
      >
        <ImageOff className="h-8 w-8" aria-hidden="true" />
        <span className="text-xs font-semibold">
          {t("Pending: ", "Pendiente: ")}
          {t(pendingEn ?? "photo", pendingEs ?? "foto")}
        </span>
      </div>
    )
  }
  return (
    <figure className={`relative ${aspect} w-full overflow-hidden rounded-xl shadow-lg ${className}`}>
      <Image src={src} alt={alt ?? ""} fill sizes={sizes} className="object-cover" style={{ objectPosition }} />
      {stockComp && (
        <figcaption
          data-review-placeholder="true"
          className="absolute bottom-2 left-2 rounded bg-black/65 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white"
        >
          {t("Preview stock image (not licensed yet)", "Imagen de muestra (sin licencia aún)")}
        </figcaption>
      )}
    </figure>
  )
}

// Neutral "Photo coming soon" slot. Same look as the staff-card placeholder on About
// (dashed border, soft secondary background). Not a review-only amber box.
export function PhotoSoon({ aspect = "aspect-[4/3]", className = "", labelEn, labelEs }: { aspect?: string; className?: string; labelEn?: string; labelEs?: string }) {
  const { t } = useLanguage()
  return (
    <div
      className={`flex ${aspect} w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-secondary text-muted-foreground ${className}`}
    >
      <ImageOff className="h-9 w-9" aria-hidden="true" />
      <span className="text-xs font-semibold uppercase tracking-wide">
        {t(labelEn ?? "Photo coming soon", labelEs ?? "Foto próximamente")}
      </span>
    </div>
  )
}
