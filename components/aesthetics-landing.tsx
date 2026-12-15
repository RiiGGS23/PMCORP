"use client"

import Image from "next/image"
import { Phone, Instagram, Sparkles, ExternalLink } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { SITE } from "@/lib/site"
import { SectionImage } from "@/components/section-image"
import { AESTHETICS_INSTAGRAM, AESTHETICS_BULLETS } from "@/components/medical-aesthetics"
import { CherryWidgets } from "@/components/cherry-widgets"
import { BeforeAfterGallery } from "@/components/before-after-gallery"
import { StudioGallery } from "@/components/studio-gallery"

// Standalone landing page for Paredes Medical Aesthetics. All wording is Diana's exact Dec 7
// 2026 text (Spanish is our translation and needs her proofread). No prices, results, claims,
// credentials, booking or forms. The only actions are a phone call and the Instagram link.
// Palette: see .aesthetics-theme in globals.css.
export function AestheticsLanding() {
  const { t } = useLanguage()
  const callBtn =
    "inline-flex min-h-12 items-center justify-center rounded-md bg-[var(--pma-rose)] px-6 text-base font-bold text-white shadow-sm hover:bg-[var(--pma-rose-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pma-rose-deep)]"
  const igBtn =
    "inline-flex min-h-12 items-center justify-center rounded-md border-2 border-[var(--pma-rose-deep)] bg-white px-6 text-base font-bold text-[var(--pma-rose-deep)] hover:bg-[var(--pma-blush-2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pma-rose-deep)]"

  return (
    <div className="aesthetics-theme flex flex-col bg-[var(--pma-blush)] text-[var(--pma-ink)]">
      {/* Hero */}
      <section className="bg-[var(--pma-blush-2)]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-14 md:flex-row md:gap-14 md:py-20">
          <div className="flex flex-1 flex-col items-center gap-5 text-center md:items-start md:text-left">
            <h1 className="text-balance text-4xl font-bold text-[var(--pma-rose-deep)] md:text-5xl">Paredes Medical Aesthetics</h1>
            <p className="text-xl font-semibold md:text-2xl">{t("Medical aesthetics in Coachella", "Medicina estética en Coachella")}</p>
            <p className="max-w-xl text-lg leading-relaxed">
              {t(
                "Dr. Gustavo A. Paredes also offers medical aesthetics services at Paredes Medical Aesthetics in Coachella.",
                "El Dr. Gustavo A. Paredes también ofrece servicios de medicina estética en Paredes Medical Aesthetics, en Coachella."
              )}
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a id="hero-call" href={SITE.phoneHref} className={callBtn}>
                <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
                {t("Call", "Llame al")} {SITE.phoneDisplay}
              </a>
              <a href={AESTHETICS_INSTAGRAM} target="_blank" rel="noopener noreferrer" className={igBtn}>
                <Instagram className="mr-2 h-5 w-5" aria-hidden="true" />
                @paredes.aesthetics
                <span className="sr-only">{t("(Instagram, opens in a new tab)", "(Instagram, se abre en una pestaña nueva)")}</span>
              </a>
              <a href="#cherry-financing" className={igBtn}>
                {t("Financing available", "Financiamiento disponible")}
              </a>
            </div>
          </div>
          <div className="w-64 shrink-0 overflow-hidden rounded-2xl bg-white p-3 shadow-md sm:w-72">
            <Image
              src="/images/aesthetics/pma-logo-480.webp"
              alt="Paredes Medical Aesthetics"
              width={480}
              height={496}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      {/* Consultation text + stock comp */}
      <section>
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14 md:flex-row md:items-center md:gap-12 md:py-16">
          <div className="w-full md:w-5/12">
            {/* Dec 11: real treatment-room photo (from Diana) replaces the iStock comp here, so no stock photo
                repeats between this page and the Services page. */}
            <SectionImage
              src="/images/aesthetics/studio-room-consult-1000.webp"
              alt={t(
                "A treatment room at Paredes Medical Aesthetics with a reclining treatment chair and a shelf of skin-care products",
                "Una sala de tratamiento en Paredes Medical Aesthetics con una silla reclinable y un estante con productos para el cuidado de la piel"
              )}
              objectPosition="60% 55%"
            />
          </div>
          <div className="flex flex-1 flex-col gap-4">
            <h2 className="text-3xl font-bold text-[var(--pma-rose-deep)]">{t("Your consultation", "Su consulta")}</h2>
            <p className="text-lg leading-relaxed">
              {t(
                "During your consultation, you can discuss your skin concerns and treatment goals with Dr. Paredes and learn which options may be right for you.",
                "Durante su consulta, puede hablar con el Dr. Paredes sobre sus inquietudes de la piel y sus objetivos de tratamiento, y conocer qué opciones pueden ser adecuadas para usted."
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Services: only the four items Diana listed */}
      <section className="bg-[var(--pma-blush-2)]">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-16">
          <h2 className="text-3xl font-bold text-[var(--pma-rose-deep)]">{t("Services", "Servicios")}</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {AESTHETICS_BULLETS.map((b) => (
              <li key={b.en} className="flex items-start gap-3 rounded-xl border-2 border-[var(--pma-peach)] bg-white p-5">
                <Sparkles className="mt-1 h-5 w-5 shrink-0 text-[var(--pma-rose)]" aria-hidden="true" />
                <span className="text-lg leading-snug">{t(b.en, b.es)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Shop skincare: Circadia online shop (Dec 14 2026). Placed after Services and before Cherry financing. */}
      <section id="shop-skincare" className="scroll-mt-24" aria-labelledby="shop-skincare-title">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-14">
          <div className="flex flex-col gap-5 rounded-xl border-2 border-[var(--pma-peach)] bg-white p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
            <div>
              <h2 id="shop-skincare-title" className="text-3xl font-bold text-[var(--pma-rose-deep)]">
                {t("Shop Skincare", "Compre productos para el cuidado de la piel")}
              </h2>
              <p className="mt-2 text-lg leading-relaxed">
                {t(
                  "Shop Circadia professional skincare products online.",
                  "Compre en línea productos profesionales para el cuidado de la piel de Circadia."
                )}
              </p>
            </div>
            <a href={SITE.circadiaShop} target="_blank" rel="noopener noreferrer" className={`${callBtn} shrink-0 gap-2`}>
              {t("Visit our Circadia shop", "Visite nuestra tienda Circadia")}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">{t("(opens in a new tab)", "(se abre en una pestaña nueva)")}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Studio photos (Dec 11 2026): staff and treatment rooms only, no patients */}
      <StudioGallery />

      {/* Before & After gallery (Dec 10 2026) */}
      <BeforeAfterGallery />

      {/* Book online through Cherry (Dec 15 2026): outbound link only, no forms. Placed just before Cherry financing. */}
      <section id="book-online" className="scroll-mt-24" aria-labelledby="book-online-title">
        <div className="mx-auto max-w-6xl px-4 pt-12 md:pt-14">
          <div className="flex flex-col gap-5 rounded-xl border-2 border-[var(--pma-peach)] bg-white p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
            <div>
              <h2 id="book-online-title" className="text-3xl font-bold text-[var(--pma-rose-deep)]">
                {t("Book Online", "Reserve en línea")}
              </h2>
              <p className="mt-2 text-lg leading-relaxed">
                {t(
                  "Book an aesthetics appointment online through Cherry.",
                  "Reserve una cita de estética en línea a través de Cherry."
                )}
              </p>
            </div>
            <a href={SITE.cherryBooking} target="_blank" rel="noopener noreferrer" className={`${callBtn} shrink-0 gap-2`}>
              {t("Book now", "Reserve ahora")}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">{t("(Cherry booking, opens in a new tab)", "(reservas de Cherry, se abre en una pestaña nueva)")}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Payment plans with Cherry (Dec 8 2026, Gustavo: "build it into the preview"). Aesthetics only. */}
      <section id="cherry-financing" className="scroll-mt-24" aria-labelledby="cherry-financing-title">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-16">
          <h2 id="cherry-financing-title" className="text-3xl font-bold text-[var(--pma-rose-deep)]">
            {t("Payment Plans with Cherry", "Planes de pago con Cherry")}
          </h2>
          <div className="mt-6">
            <CherryWidgets />
          </div>
        </div>
      </section>

      {/* CTA: phone and Instagram only */}
      <section className="bg-[var(--pma-rose-deep)] text-white">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-14 text-center">
          <h2 className="text-balance text-3xl font-bold">{t("To schedule a consultation, call", "Para programar una consulta, llame al")} {SITE.phoneDisplay}</h2>
          <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <a
              href={SITE.phoneHref}
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-white px-6 text-base font-bold text-[var(--pma-rose-deep)] hover:bg-[var(--pma-blush-2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
              {t("Call", "Llame al")} {SITE.phoneDisplay}
            </a>
            <a
              href={AESTHETICS_INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-md border-2 border-white px-6 text-base font-bold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Instagram className="mr-2 h-5 w-5" aria-hidden="true" />
              {t("Follow Paredes Medical Aesthetics on Instagram", "Siga a Paredes Medical Aesthetics en Instagram")}
              <span className="sr-only">{t("(opens in a new tab)", "(se abre en una pestaña nueva)")}</span>
            </a>
          </div>
          <p className="text-sm text-white/90">{t("Follow for service updates.", "Síganos para conocer las novedades de nuestros servicios.")}</p>
        </div>
      </section>

    </div>
  )
}
