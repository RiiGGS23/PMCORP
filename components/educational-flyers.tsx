"use client"

import { Download, FileText } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

// Dec 11 (Diana): educational flyers, provided as PDFs and copied unchanged into
// public/docs/flyers/. Thumbnails are the first page of each PDF (metadata-free WebP).
// EN/ES pairs share one card. Flyers are DOHC / AHA material, shown as provided.
type Lang = "en" | "es" | "both"
type Flyer = { file: string; thumb: string; lang: Lang; w: number; h: number; titleEn: string; titleEs: string }
type Group = { key: string; titleEn: string; titleEs: string; items: Flyer[] }

const P = "/images/flyers/"
const D = "/docs/flyers/"

const GROUPS: Group[] = [
  {
    key: "circle",
    titleEn: "You're in Our Circle of Care",
    titleEs: "Está en nuestro Círculo de Atención",
    items: [{ file: "dohc-circle-of-care.pdf", thumb: "dohc-circle-of-care.webp", lang: "both", w: 464, h: 600, titleEn: "You're in Our Circle of Care (Dr. Paredes)", titleEs: "Está en nuestro Círculo de Atención (Dr. Paredes)" }],
  },
  {
    key: "asthma",
    titleEn: "Asthma and COPD",
    titleEs: "Asma y EPOC",
    items: [
      { file: "dohc-asthma-en.pdf", thumb: "dohc-asthma-en.webp", lang: "en", w: 480, h: 341, titleEn: "Managing Your Asthma and COPD", titleEs: "Managing Your Asthma and COPD" },
      { file: "dohc-asthma-es.pdf", thumb: "dohc-asthma-es.webp", lang: "es", w: 480, h: 371, titleEn: "Manejar su asma y EPOC", titleEs: "Manejar su asma y EPOC" },
    ],
  },
  {
    key: "classes",
    titleEn: "Free Health Education Services",
    titleEs: "Servicios gratuitos de educación para la salud",
    items: [
      { file: "dohc-education-classes-en.pdf", thumb: "dohc-education-classes-en.webp", lang: "en", w: 480, h: 341, titleEn: "FREE Health Education Services For Our Members", titleEs: "FREE Health Education Services For Our Members" },
      { file: "dohc-education-classes-es.pdf", thumb: "dohc-education-classes-es.webp", lang: "es", w: 480, h: 341, titleEn: "GRATIS, Servicios de educación de la salud para nuestros miembros", titleEs: "GRATIS, Servicios de educación de la salud para nuestros miembros" },
    ],
  },
  {
    key: "falls",
    titleEn: "Fall Prevention",
    titleEs: "Prevención de caídas",
    items: [
      { file: "fall-prevention-en.pdf", thumb: "fall-prevention-en.webp", lang: "both", w: 464, h: 600, titleEn: "Preventing Falls: Facts About Older Adults", titleEs: "Prevenir las caídas: datos sobre los adultos mayores" },
      { file: "fall-prevention-es.pdf", thumb: "fall-prevention-es.webp", lang: "both", w: 464, h: 600, titleEn: "Stable Steps Fall Prevention Facts Class", titleEs: "Clase informativa sobre prevención de caídas Stable Steps" },
    ],
  },
  {
    key: "bladder",
    titleEn: "Bladder and Urinary Issues",
    titleEs: "Problemas de vejiga y urinarios",
    items: [{ file: "dohc-incontinence-en.pdf", thumb: "dohc-incontinence-en.webp", lang: "both", w: 464, h: 600, titleEn: "Facts About Bladder and Urinary Issues", titleEs: "Datos sobre problemas de vejiga y urinarios" }],
  },
  {
    key: "bp",
    titleEn: "Blood Pressure Measurement",
    titleEs: "Medición de la presión arterial",
    items: [{ file: "aha-blood-pressure-measurement.pdf", thumb: "aha-blood-pressure-measurement.webp", lang: "both", w: 464, h: 600, titleEn: "AHA Blood Pressure Measurement Instructions", titleEs: "Instrucciones de la AHA para medir la presión arterial" }],
  },
  {
    key: "diabetes",
    titleEn: "Diabetes",
    titleEs: "Diabetes",
    items: [{ file: "dohc-diabetes-es.pdf", thumb: "dohc-diabetes-es.webp", lang: "es", w: 480, h: 341, titleEn: "Cómo vivir bien con diabetes", titleEs: "Cómo vivir bien con diabetes" }],
  },
  {
    key: "home-health",
    titleEn: "Home Health",
    titleEs: "Atención médica en el hogar",
    items: [{ file: "dohc-home-health-en.pdf", thumb: "dohc-home-health-en.webp", lang: "en", w: 480, h: 371, titleEn: "Desert Oasis Healthcare Home Health", titleEs: "Desert Oasis Healthcare Home Health" }],
  },
  {
    key: "cad",
    titleEn: "Coronary Artery Disease",
    titleEs: "Enfermedad de las arterias coronarias",
    items: [{ file: "dohc-cad-en.pdf", thumb: "dohc-cad-en.webp", lang: "en", w: 480, h: 341, titleEn: "Preventing CAD (Coronary Artery Disease)", titleEs: "Preventing CAD (Coronary Artery Disease)" }],
  },
  {
    key: "advance",
    titleEn: "Advance Directives and POLST",
    titleEs: "Directivas anticipadas y POLST",
    items: [{ file: "dohc-advance-directive-en.pdf", thumb: "dohc-advance-directive-en.webp", lang: "en", w: 480, h: 371, titleEn: "Life Planning Is Too Important to Put Off!", titleEs: "Life Planning Is Too Important to Put Off!" }],
  },
]

export function EducationalFlyers() {
  const { t, lang: language } = useLanguage()
  const badge = (l: Lang) => (l === "both" ? t("English / Español", "Español / English") : l === "en" ? t("English", "Inglés") : t("Spanish", "Español"))
  // On the Spanish site, show the Spanish flyer first within each pair.
  const order = (items: Flyer[]) => (language === "es" ? [...items].sort((a, b) => (a.lang === "es" ? -1 : 0) - (b.lang === "es" ? -1 : 0)) : items)

  return (
    <section id="educational-flyers" className="scroll-mt-24" aria-labelledby="educational-flyers-title">
      <h2 id="educational-flyers-title" className="text-3xl font-bold text-brand-navy">
        {t("Educational Flyers", "Folletos educativos")}
      </h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
        {t(
          "Health education flyers from Desert Oasis Healthcare and the American Heart Association. Select a flyer to view or download the PDF.",
          "Folletos de educación para la salud de Desert Oasis Healthcare y la American Heart Association. Seleccione un folleto para ver o descargar el PDF."
        )}
      </p>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2">
        {GROUPS.map((g) => (
          <li key={g.key} className="flex flex-col rounded-lg border border-border bg-card p-4 sm:p-5">
            <h3 className="flex items-center gap-2 font-bold text-brand-navy">
              <FileText className="h-4 w-4 shrink-0 text-brand-teal" aria-hidden="true" />
              {t(g.titleEn, g.titleEs)}
            </h3>
            <div className={`mt-4 grid flex-1 gap-4 ${g.items.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
              {order(g.items).map((f) => {
                const title = t(f.titleEn, f.titleEs)
                return (
                  <div key={f.file} className="flex flex-col">
                    <a
                      href={D + f.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group block overflow-hidden rounded-md border border-border bg-secondary ${g.items.length > 1 ? "" : "mx-auto w-full max-w-xs"}`}
                      aria-label={`${t("View PDF", "Ver PDF")}: ${title} (${badge(f.lang)})`}
                    >
                      <img
                        src={P + f.thumb}
                        width={f.w}
                        height={f.h}
                        alt={`${t("First page of the flyer", "Primera página del folleto")}: ${title}`}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full transition-opacity group-hover:opacity-90"
                      />
                    </a>
                    <p className="mt-2 text-sm font-semibold leading-snug text-foreground">{title}</p>
                    <span className="mt-1 inline-flex w-fit rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold text-brand-navy">{badge(f.lang)}</span>
                    <a
                      href={D + f.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-navy underline underline-offset-4 hover:text-brand-teal"
                    >
                      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {t("View or download PDF", "Ver o descargar PDF")}
                      <span className="sr-only">{`: ${title} ${t("(opens in a new tab)", "(se abre en una pestaña nueva)")}`}</span>
                    </a>
                  </div>
                )
              })}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
