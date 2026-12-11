"use client"

import { useLanguage } from "@/lib/language-context"

// Dec 11 2026 (Diana): staff-only and treatment-room photos for /aesthetics. No patients, no names.
// Held for consent and NOT used: aesthetics-01..04, 08..13, 17..19. Square frames with object-fit: cover;
// object-position keeps the subject in frame. WebP, color-managed to sRGB, all metadata stripped.
type Photo = {
  src: string
  w: number
  h: number
  pos: string
  altEn: string
  altEs: string
}

const PHOTOS: Photo[] = [
  {
    src: "/images/aesthetics/studio-staff-machine-720.webp",
    w: 720,
    h: 754,
    pos: "50% 45%",
    altEn: "Two team members standing beside a skin-care treatment machine in front of the Paredes Medical Aesthetics sign",
    altEs: "Dos miembros del equipo junto a una máquina de tratamiento para la piel, frente al letrero de Paredes Medical Aesthetics",
  },
  {
    src: "/images/aesthetics/studio-skin-analysis-720.webp",
    w: 720,
    h: 761,
    pos: "50% 50%",
    altEn: "A team member at a skin-analysis station with a computer",
    altEs: "Una integrante del equipo en una estación de análisis de la piel con una computadora",
  },
  {
    src: "/images/aesthetics/studio-room-chair-720.webp",
    w: 720,
    h: 960,
    pos: "50% 62%",
    altEn: "A treatment room with a reclining treatment chair and a shelf of skin-care products",
    altEs: "Una sala de tratamiento con una silla reclinable y un estante con productos para el cuidado de la piel",
  },
  {
    src: "/images/aesthetics/studio-room-wide-960.webp",
    w: 960,
    h: 720,
    pos: "100% 50%",
    altEn: "A treatment room with a reclining chair, cabinets and a shelf of skin-care products",
    altEs: "Una sala de tratamiento con una silla reclinable, gabinetes y un estante con productos para el cuidado de la piel",
  },
]

export function StudioGallery() {
  const { t } = useLanguage()
  return (
    <section id="studio" className="scroll-mt-24" aria-labelledby="studio-title">
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-16">
        <h2 id="studio-title" className="text-3xl font-bold text-[var(--pma-rose-deep)]">
          {t("Inside Paredes Medical Aesthetics", "Dentro de Paredes Medical Aesthetics")}
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {PHOTOS.map((p) => (
            <li key={p.src} className="overflow-hidden rounded-xl border-2 border-[var(--pma-peach)] bg-white p-1.5 sm:p-2">
              <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                <img
                  src={p.src}
                  width={p.w}
                  height={p.h}
                  alt={t(p.altEn, p.altEs)}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: p.pos }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
