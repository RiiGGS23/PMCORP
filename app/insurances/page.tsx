"use client"

import Image from "next/image"
import { Phone, ExternalLink } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { SITE } from "@/lib/site"
import { Button } from "@/components/ui/button"

// Copy from Diana's draft: Insurance EN (webpage2 p.5) / Seguros médicos ES (webpage1 p.5).
// Dec 7 2026 (Diana's email, item 6): new "Plans We Accept" text, her health plan logos, and
// the DOHC accepted-insurance link she supplied. Logos are examples only (her wording).
// UnitedHealthcare: her attachment was a web page, so the logo is the official one from uhc.com.
const PLAN_LOGOS = [
  { name: "Aetna", src: "/images/plans/plan-aetna.webp", w: 480, h: 95 },
  { name: "Alignment Health", src: "/images/plans/plan-alignment-health.webp", w: 318, h: 160 },
  { name: "Anthem Blue Cross", src: "/images/plans/plan-anthem.webp", w: 480, h: 119 },
  { name: "Blue Shield of California", src: "/images/plans/plan-blue-shield-ca.webp", w: 480, h: 125 },
  { name: "Cigna Healthcare", src: "/images/plans/plan-cigna.webp", w: 295, h: 160 },
  { name: "Humana", src: "/images/plans/plan-humana.webp", w: 480, h: 98 },
  { name: "SCAN Health Plan", src: "/images/plans/plan-scan.webp", w: 250, h: 72 },
  { name: "UnitedHealthcare", src: "/images/plans/plan-unitedhealthcare.svg", w: 594, h: 186 },
]
const DOHC_ACCEPTED_INSURANCE = "https://www.mydohc.com/accepted-insurance/"

export default function InsurancesPage() {
  const { t } = useLanguage()

  return (
    <div className="flex flex-col">
      <section className="bg-brand-navy">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center md:py-20">
          <h1 className="text-balance text-4xl font-bold text-brand-warm-white md:text-5xl">
            {t("Insurance Information", "Información sobre seguros médicos")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-warm-white/80">
            {t(
              "Understanding your insurance should not stand in the way of getting care. Our team can help you check whether Paredes Medical Corporation participates in your specific health plan and medical group.",
              "Comprender su seguro médico no debería ser un obstáculo para recibir atención. Nuestro equipo puede ayudarle a verificar si Paredes Medical Corporation participa en su plan de seguro y grupo médico específicos."
            )}
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-4xl px-4 py-14 md:py-16">
          <h2 className="text-2xl font-bold text-brand-navy md:text-3xl">{t("Plans We Accept", "Seguros que aceptamos")}</h2>
          <div className="mt-4 flex flex-col gap-4 leading-relaxed text-muted-foreground">
            <p>
              {t(
                "The health plans listed here are examples of plans we may accept. Our participation can vary by plan and network, even within the same insurance company.",
                "Los planes de salud que aparecen aquí son ejemplos de planes que podemos aceptar. Nuestra participación puede variar según el plan y la red, incluso dentro de la misma compañía de seguros."
              )}
            </p>
            <p>
              {t(
                "Before your first visit or if your insurance changes, please check with both your health plan and our office to confirm that Paredes Medical Corporation is in your network. Have your insurance card handy when you call.",
                "Antes de su primera visita o si cambia su seguro, consulte tanto con su plan de salud como con nuestra oficina para confirmar que Paredes Medical Corporation forma parte de su red. Tenga a la mano su tarjeta de seguro cuando llame."
              )}
            </p>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4" aria-label={t("Example health plans", "Ejemplos de planes de salud")}>
            {PLAN_LOGOS.map((p) => (
              <li key={p.name} className="flex h-24 items-center justify-center rounded-lg border border-border bg-white p-3">
                <Image src={p.src} alt={p.name} width={p.w} height={p.h} className="max-h-14 w-auto object-contain" />
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted-foreground">
            {t("Logos are trademarks of their respective owners.", "Los logotipos son marcas registradas de sus respectivos propietarios.")}
          </p>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            {t(
              "For the latest information on plans that work with Desert Oasis Healthcare (DOHC), ",
              "Para obtener la información más reciente sobre los planes que trabajan con Desert Oasis Healthcare (DOHC), "
            )}
            <a
              href={DOHC_ACCEPTED_INSURANCE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-brand-navy underline underline-offset-4 hover:text-brand-teal"
            >
              {t("visit the DOHC website", "visite el sitio web de DOHC")}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            .
          </p>

          <h2 className="mt-10 text-2xl font-bold text-brand-navy md:text-3xl">
            {t("Selecting Dr. Paredes as Your Primary Care Physician", "Cómo elegir al Dr. Paredes como su médico de cabecera")}
          </h2>
          <div className="mt-4 flex flex-col gap-4 leading-relaxed text-muted-foreground">
            <p>
              {t(
                "Some health plans require you to select an assigned primary care physician, also called a PCP.",
                "Algunos planes requieren que usted tenga un médico de atención primaria asignado, también conocido como PCP o médico de cabecera."
              )}
            </p>
            <p>
              {t(
                "To select Dr. Paredes, contact your health plan's member services department using the number on your insurance card. Ask whether he is available through your specific plan and medical group and when the assignment will take effect.",
                "Para elegir al Dr. Paredes, llame al departamento de servicios para miembros de su seguro, al número que aparece en su tarjeta. Pregunte si puede seleccionarlo a través de su plan y grupo médico específicos y a partir de qué fecha entraría en vigor la asignación."
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brand-teal">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 py-14 text-center text-accent-foreground">
          <h2 className="text-3xl font-bold">{t("Need Help Getting Started?", "¿Necesita ayuda para comenzar?")}</h2>
          <p className="max-w-xl text-accent-foreground/90">
            {t(
              `Call ${SITE.phoneDisplay}. Our team is happy to help.`,
              `Llame al ${SITE.phoneDisplay}. Nuestro equipo con gusto le ayudará.`
            )}
          </p>
          <Button asChild size="lg" className="min-h-12 bg-brand-red text-destructive-foreground hover:bg-brand-red/90">
            <a href={SITE.phoneHref}>
              <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
              {t("Call", "Llame al")} {SITE.phoneDisplay}
            </a>
          </Button>
        </div>
      </section>
    </div>
  )
}
