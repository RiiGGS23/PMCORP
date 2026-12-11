"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { SectionImage } from "@/components/section-image"

// Diana's exact Medical Aesthetics text (Dec 7 2026 email, item 18). Spanish is our
// translation and needs Diana's proofread. Do not add services or claims beyond this list.
export const AESTHETICS_INSTAGRAM = "https://www.instagram.com/paredes.aesthetics/"

export const AESTHETICS_BULLETS = [
  { en: "Injectables such as Botox® and Xeomin®", es: "Inyectables como Botox® y Xeomin®" },
  {
    en: "Microneedling with platelet-rich fibrin (PRF)",
    es: "Microagujas (microneedling) con fibrina rica en plaquetas (PRF)",
  },
  {
    en: "Nonsurgical removal of select skin lesions, such as skin tags, moles, and warts, after evaluation by Dr. Paredes",
    es: "Eliminación no quirúrgica de ciertas lesiones de la piel, como acrocordones, lunares y verrugas, después de una evaluación del Dr. Paredes",
  },
  {
    en: "Treatment options for acne scars, keloid scars, and uneven skin texture",
    es: "Opciones de tratamiento para cicatrices de acné, cicatrices queloides y textura irregular de la piel",
  },
]

// Short excerpt for the Services page; the full page is /aesthetics.
export function MedicalAesthetics() {
  const { t } = useLanguage()
  return (
    <div className="flex flex-col gap-8 md:flex-row md:items-start">
      <div className="w-full md:w-5/12">
        <SectionImage
          src="/images/stock/istock-comp-2117804006.webp"
          alt={t("A consultation at an aesthetics office", "Una consulta en un consultorio de estética")}
          stockComp
        />
      </div>
      <div className="flex flex-1 flex-col gap-4">
        <Link
          href="/aesthetics"
          className="inline-block w-48 self-start rounded-xl bg-white p-2 shadow-sm sm:w-56"
          aria-label={t("Paredes Medical Aesthetics", "Paredes Medical Aesthetics")}
        >
          <Image
            src="/images/aesthetics/pma-logo-800.webp"
            alt="Paredes Medical Aesthetics"
            width={800}
            height={826}
            sizes="(min-width: 640px) 224px, 192px"
            className="h-auto w-full"
          />
        </Link>
        <h2 className="text-3xl font-bold text-brand-navy">{t("Medical Aesthetics", "Medicina estética")}</h2>
        <p className="leading-relaxed text-muted-foreground">
          {t(
            "Dr. Gustavo A. Paredes also offers medical aesthetics services at Paredes Medical Aesthetics in Coachella. During your consultation, you can discuss your skin concerns and treatment goals with Dr. Paredes and learn which options may be right for you.",
            "El Dr. Gustavo A. Paredes también ofrece servicios de medicina estética en Paredes Medical Aesthetics, en Coachella. Durante su consulta, puede hablar con el Dr. Paredes sobre sus inquietudes de la piel y sus objetivos de tratamiento, y conocer qué opciones pueden ser adecuadas para usted."
          )}
        </p>
        <div>
          <Button asChild variant="outline" className="min-h-11 border-brand-navy text-brand-navy hover:bg-brand-navy/5">
            <Link href="/aesthetics">
              {t("See Paredes Medical Aesthetics", "Ver Paredes Medical Aesthetics")}
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
