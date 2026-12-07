"use client"

import { useLanguage } from "@/lib/language-context"
import { ReviewPlaceholder } from "@/components/review-placeholder"
import { MedicalAesthetics } from "@/components/medical-aesthetics"

// Dec 7 2026: Diana supplied the exact Medical Aesthetics text (shared with the Services page).
export function AestheticsContent() {
  const { t } = useLanguage()
  return (
    <div className="flex flex-col">
      <section className="bg-brand-navy">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center md:py-20">
          <p className="text-4xl font-bold text-brand-warm-white md:text-5xl">{t("Paredes Medical Aesthetics", "Paredes Medical Aesthetics")}</p>
        </div>
      </section>
      <section className="bg-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14 md:py-16">
          <MedicalAesthetics showPageLink={false} headingLevel="h1" />
          <ReviewPlaceholder
            en="Still pending for this page: any additional aesthetics copy or photos from Diana. The Spanish text is a translation that needs Diana's proofread."
            es="Pendiente para esta página: texto o fotos adicionales de estética de parte de Diana. El texto en español es una traducción que Diana debe revisar."
          />
        </div>
      </section>
    </div>
  )
}
