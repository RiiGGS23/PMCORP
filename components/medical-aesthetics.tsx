"use client"

import Link from "next/link"
import { Instagram, ArrowRight, Phone } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { SITE } from "@/lib/site"
import { Button } from "@/components/ui/button"
import { SectionImage } from "@/components/section-image"

// Diana's exact Medical Aesthetics text (Dec 7 2026 email, item 18). Spanish is our
// translation and needs Diana's proofread. Do not add services or claims beyond this list.
export const AESTHETICS_INSTAGRAM = "https://www.instagram.com/paredes.aesthetics/"

const bullets = [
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

export function MedicalAesthetics({ showPageLink = true, headingLevel = "h2" }: { showPageLink?: boolean; headingLevel?: "h1" | "h2" }) {
  const { t } = useLanguage()
  const Heading = headingLevel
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
        <Heading className="text-3xl font-bold text-brand-navy">{t("Medical Aesthetics", "Medicina estética")}</Heading>
        <p className="leading-relaxed text-muted-foreground">
          {t(
            "Dr. Gustavo A. Paredes also offers medical aesthetics services at Paredes Medical Aesthetics in Coachella. During your consultation, you can discuss your skin concerns and treatment goals with Dr. Paredes and learn which options may be right for you.",
            "El Dr. Gustavo A. Paredes también ofrece servicios de medicina estética en Paredes Medical Aesthetics, en Coachella. Durante su consulta, puede hablar con el Dr. Paredes sobre sus inquietudes de la piel y sus objetivos de tratamiento, y conocer qué opciones pueden ser adecuadas para usted."
          )}
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-foreground">
          {bullets.map((b) => (
            <li key={b.en}>{t(b.en, b.es)}</li>
          ))}
        </ul>
        <p className="leading-relaxed text-muted-foreground">
          {t("To schedule a consultation, call ", "Para programar una consulta, llame al ")}
          <a href={SITE.phoneHref} className="font-semibold text-brand-navy underline underline-offset-4">
            {SITE.phoneDisplay}
          </a>
          {t(". Follow ", ". Siga a ")}
          <a
            href={AESTHETICS_INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand-navy underline underline-offset-4"
          >
            {t("Paredes Medical Aesthetics on Instagram", "Paredes Medical Aesthetics en Instagram")}
          </a>
          {t(" for service updates.", " para conocer las novedades de sus servicios.")}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild className="min-h-11 bg-brand-red text-destructive-foreground hover:bg-brand-red/90">
            <a href={SITE.phoneHref}>
              <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
              {t("Call", "Llame al")} {SITE.phoneDisplay}
            </a>
          </Button>
          {showPageLink && (
            <Button asChild variant="outline" className="min-h-11 border-brand-navy text-brand-navy hover:bg-brand-navy/5">
              <Link href="/aesthetics">
                {t("Paredes Medical Aesthetics", "Paredes Medical Aesthetics")}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          )}
          <Button asChild variant="outline" className="min-h-11 border-brand-navy text-brand-navy hover:bg-brand-navy/5">
            <a href={AESTHETICS_INSTAGRAM} target="_blank" rel="noopener noreferrer">
              <Instagram className="mr-2 h-4 w-4" aria-hidden="true" />
              @paredes.aesthetics
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
