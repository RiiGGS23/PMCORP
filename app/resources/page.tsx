"use client"

import type { ReactNode } from "react"
import { Phone, CheckCircle2, ExternalLink, Instagram, Facebook, FileText, Download } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { SITE, DOHC } from "@/lib/site"
import { Button } from "@/components/ui/button"
import { SectionImage } from "@/components/section-image"
import { MediaVideos } from "@/components/media-videos"
import { DohcLogo } from "@/components/dohc-logo"
import { TikTokIcon } from "@/components/tiktok-icon"
import { EducationalFlyers } from "@/components/educational-flyers"

// Copy from Diana's draft: Patient Resources EN (webpage2 p.3) / Recursos para pacientes ES
// (webpage1 p.7), plus her Dec 7 2026 email: New Patient Forms download line (her 4 blank
// PDFs, checked blank before publishing), "take" -> "taking", new Prescription Refills text,
// Records Request Forms removed, Additional Resources renamed with her DOHC links, Facebook in
// Stay Connected, podcast videos in a Media section, stock images staggered left/right.
// Spanish for her new English text is our translation and needs Diana's proofread.

const FORMS = [
  { href: "/forms/pmc-intake-forms-english.pdf", en: "New patient intake forms (English)", es: "Formularios de admisión para nuevos pacientes (inglés)" },
  { href: "/forms/pmc-patient-health-questionnaire-english.pdf", en: "Patient registration and health questionnaire (English)", es: "Registro y cuestionario de salud del paciente (inglés)" },
  { href: "/forms/pmc-intake-forms-spanish.pdf", en: "New patient intake forms (Spanish)", es: "Formularios de admisión para nuevos pacientes (español)" },
  { href: "/forms/pmc-patient-health-questionnaire-spanish.pdf", en: "Patient registration and health questionnaire (Spanish)", es: "Registro y cuestionario de salud del paciente (español)" },
]

type Resource = { en: string; es: string; href?: string; external?: boolean; pendingEn?: string; pendingEs?: string }
const additionalResources: Resource[] = [
  { en: "New Patient Forms", es: "Formularios para nuevos pacientes", href: "#new-patient-forms" },
  { en: "DOHC Health Plan Classes & Events", es: "Clases y eventos del plan de salud de DOHC", href: "https://www.mydohc.com/classes-events/", external: true },
  { en: "DOHC Patient Resources", es: "Recursos para pacientes de DOHC", href: "https://www.mydohc.com/patient-resources/", external: true },
  {
    en: "Educational Flyers",
    es: "Folletos educativos",
    href: "#educational-flyers",
  },
  { en: "Desert Oasis Healthcare (DOHC) main page", es: "Página principal de Desert Oasis Healthcare (DOHC)", href: "https://www.mydohc.com/", external: true },
]

function Block({ image, reverse = false, children, id }: { image: ReactNode; reverse?: boolean; children: ReactNode; id?: string }) {
  return (
    <div id={id} className={`mt-12 flex scroll-mt-24 flex-col gap-8 first:mt-0 md:items-start ${reverse ? "md:flex-row-reverse" : "md:flex-row"}`}>
      <div className="w-full md:w-5/12">{image}</div>
      <div className="flex-1">{children}</div>
    </div>
  )
}

export default function ResourcesPage() {
  const { t } = useLanguage()
  const h2 = "text-2xl font-bold text-brand-navy md:text-3xl"

  return (
    <div className="flex flex-col">
      <section className="bg-brand-navy">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-teal">
            {t("Patient Resources", "Recursos para pacientes")}
          </p>
          <h1 className="mt-2 text-balance text-4xl font-bold text-brand-warm-white md:text-5xl">
            {t("Information to Help You Prepare", "Información para prepararse para su visita")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-warm-white/80">
            {t(
              "We want you to feel informed and ready for your visit. Here you will find practical information, patient forms, and educational resources.",
              "Queremos que usted se sienta informado y preparado para su consulta. Aquí encontrará información práctica, formularios y recursos educativos."
            )}
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-16">
          {/* Preparing for your visit: image right */}
          <Block
            reverse
            image={
              <SectionImage
                src="/images/events/event-02-640.webp"
                alt={t("Staff member assisting a visitor at a Desert Oasis Healthcare mobile health event", "Miembro del personal ayudando a un visitante en un evento de salud móvil de Desert Oasis Healthcare")}
              />
            }
          >
            <h2 className={h2}>{t("Preparing for Your First Visit", "Cómo prepararse para su primera visita")}</h2>
            <p className="mt-4 text-muted-foreground">{t("Please bring:", "Por favor, traiga:")}</p>
            <ul className="mt-3 flex flex-col gap-3">
              {[
                { en: "Your photo identification and current insurance card.", es: "Su identificación con fotografía y tarjeta de seguro vigente." },
                { en: "A current list of medications, including vitamins and supplements.", es: "Una lista actualizada de sus medicamentos, incluyendo vitaminas y suplementos." },
                {
                  en: "Your medication bottles if you are unsure what medication you are taking.",
                  es: "Los envases de sus medicamentos si no está seguro de qué medicamentos está tomando.",
                },
                {
                  en: "Any relevant medical records or information about recent hospital, emergency room, or specialist visits.",
                  es: "Registros médicos relevantes o información sobre visitas recientes al hospital, a la sala de emergencias o con especialistas.",
                },
                { en: "A list of questions or concerns you would like to discuss.", es: "Una lista de las preguntas o inquietudes que desea conversar con el médico." },
                {
                  en: "Completed New Patient Forms if possible. Feel free to download them here:",
                  es: "Los formularios para nuevos pacientes ya completados, si es posible. Puede descargarlos aquí:",
                },
              ].map((item) => (
                <li key={item.en} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" aria-hidden="true" />
                  <span className="text-foreground">{t(item.en, item.es)}</span>
                </li>
              ))}
            </ul>
            <ul id="new-patient-forms" className="mt-4 grid scroll-mt-24 gap-2 sm:grid-cols-2" aria-label={t("New patient forms (PDF)", "Formularios para nuevos pacientes (PDF)")}>
              {FORMS.map((f) => (
                <li key={f.href}>
                  <a
                    href={f.href}
                    download
                    className="flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-semibold text-brand-navy hover:border-brand-teal hover:text-brand-teal"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t(f.en, f.es)} <span className="font-normal text-muted-foreground">(PDF)</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </Block>

          {/* Prescription refills: image left */}
          <Block
            image={
              <SectionImage
                src="/images/stock/istock-comp-1183986151.webp"
                alt={t("A doctor handing a prescription bottle to a patient", "Un médico entregando un frasco de medicamento a un paciente")}
                stockComp
              />
            }
          >
            <h2 className={h2}>{t("Prescription Refills", "Renovación de recetas")}</h2>
            <div className="mt-4 flex flex-col gap-4 leading-relaxed text-muted-foreground">
              <p>
                {t(
                  "Please call our nurse line before you run out of medication. You can speak with a medical assistant or select the prescription refill option to leave a voicemail.",
                  "Llame a nuestra línea de enfermería antes de que se le termine su medicamento. Puede hablar con un asistente médico o seleccionar la opción de renovación de recetas para dejar un mensaje de voz."
                )}
              </p>
              <p>
                {t(
                  "When speaking with our team or leaving a message, please provide your name, date of birth, callback number, medication name and dose, and the name and location of your pharmacy.",
                  "Al hablar con nuestro equipo o dejar un mensaje, indique su nombre, fecha de nacimiento, número para devolverle la llamada, nombre y dosis del medicamento, y el nombre y la ubicación de su farmacia."
                )}
              </p>
              <p>
                {t(
                  "Our team will review and process your request. We’ll contact you if we need more information or if you need a follow-up visit before your medication can be refilled.",
                  "Nuestro equipo revisará y procesará su solicitud. Nos comunicaremos con usted si necesitamos más información o si necesita una consulta de seguimiento antes de poder renovar su medicamento."
                )}
              </p>
            </div>
          </Block>

          {/* Test results: image right */}
          <Block
            reverse
            image={
              <SectionImage
                src="/images/events/event-06-640.webp"
                alt={t("Staff member assisting a visitor at a Desert Oasis Healthcare mobile health event", "Miembro del personal ayudando a un visitante en un evento de salud móvil de Desert Oasis Healthcare")}
              />
            }
          >
            <h2 className={h2}>{t("Test Results and Referrals", "Resultados y referencias a especialistas")}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {t(
                "If you have questions about a test result or pending referral, call our office. Please let us know when and where the test was completed or which specialist you were referred to so we can assist you.",
                "Si tiene preguntas sobre un resultado o una referencia pendiente, llame a nuestra oficina. Indíquenos cuándo y dónde se realizó el estudio o a qué especialista fue referido para que podamos ayudarle."
              )}
            </p>
            <p data-review-placeholder="true" className="mt-3 text-sm italic text-muted-foreground">
              {t("One more sentence is coming for this section.", "Pronto se agregará una oración más a esta sección.")}
            </p>

            {/* Dec 10 (Diana): DOHC's ANGELA flyer. DOHC's own material, shown as provided. The
                sample patient and doctor on the flyer (Robert, Dr. Neil Armstrong, 555 number)
                are placeholders from DOHC's mock-up, not real people. The PDF has English (p.1)
                and Spanish (p.2) pages. */}
            <div id="angela-referral-flyer" className="mt-6 flex flex-col gap-4 rounded-lg border border-border bg-secondary p-5 sm:flex-row sm:items-start">
              <a
                href="/docs/dohc-angela-virtual-referral-coordinator.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mx-auto block w-40 shrink-0 overflow-hidden rounded-md border border-border bg-white shadow-sm sm:mx-0"
              >
                <img
                  src={t("/images/dohc-angela-flyer-en-600.webp", "/images/dohc-angela-flyer-es-600.webp")}
                  alt={t(
                    "Thumbnail of DOHC's flyer: Meet ANGELA, your Virtual Referral Coordinator",
                    "Vista previa del folleto de DOHC: Conoce a ANGELA, tu Coordinadora de Referidos"
                  )}
                  width={600}
                  height={776}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </a>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                    {t("From Desert Oasis Healthcare (DOHC)", "De Desert Oasis Healthcare (DOHC)")}
                  </p>
                  <DohcLogo className="h-5 w-auto shrink-0 sm:h-6" />
                </div>
                <h3 className="font-bold text-brand-navy">
                  {t("Meet ANGELA, your Virtual Referral Coordinator", "Conozca a ANGELA, su Coordinadora de Referidos")}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t(
                    "This flyer is provided by DOHC. It explains how ANGELA will text or email you to help schedule a specialist appointment after your referral is approved. The example names and phone number on the flyer are samples.",
                    "Este folleto es de DOHC. Explica cómo ANGELA le enviará un mensaje de texto o correo electrónico para ayudarle a programar su cita con el especialista una vez aprobada su referencia. Los nombres y el número de teléfono de ejemplo del folleto son solo muestras."
                  )}
                </p>
                <a
                  href="/docs/dohc-angela-virtual-referral-coordinator.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-brand-navy underline underline-offset-4 hover:text-brand-teal"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {t("View or download the DOHC flyer (PDF)", "Ver o descargar el folleto de DOHC (PDF)")}
                  <span className="sr-only">{t("(opens in a new tab)", "(se abre en una pestaña nueva)")}</span>
                </a>
              </div>
            </div>
          </Block>

          {/* Additional resources: image left */}
          <Block
            id="additional-resources"
            image={
              <SectionImage
                src="/images/holding-hands-800.webp"
                alt={t("Holding an older adult's hand", "Sosteniendo la mano de un adulto mayor")}
              />
            }
          >
            <h2 className={h2}>{t("Additional Resources", "Recursos adicionales")}</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {additionalResources.map((r) => (
                <li key={r.en} className="rounded-lg border border-border bg-card p-4">
                  {r.href ? (
                    <a
                      href={r.href}
                      {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex min-h-6 items-center gap-2 font-semibold text-brand-navy underline-offset-4 hover:text-brand-teal hover:underline"
                    >
                      <FileText className="h-4 w-4 shrink-0 text-brand-teal" aria-hidden="true" />
                      {t(r.en, r.es)}
                      {r.external && (
                        <>
                          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span className="sr-only">{t("(opens in a new tab)", "(se abre en una pestaña nueva)")}</span>
                        </>
                      )}
                    </a>
                  ) : (
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <span className="flex items-center gap-2 font-semibold text-brand-navy">
                        <FileText className="h-4 w-4 shrink-0 text-brand-teal" aria-hidden="true" />
                        {t(r.en, r.es)}
                      </span>
                      <span data-review-placeholder="true" className="text-xs font-semibold text-amber-800">
                        {t("Pending: ", "Pendiente: ")}
                        {t(r.pendingEn ?? "", r.pendingEs ?? "")}
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-lg border border-border bg-secondary p-5">
              {/* Dec 11 (Diana): official DOHC logo in the top-right corner of this card. */}
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-bold text-brand-navy">{t("Desert Oasis Healthcare (DOHC) contact information", "Información de contacto de Desert Oasis Healthcare (DOHC)")}</h3>
                <DohcLogo className="mt-0.5 h-6 w-auto shrink-0 sm:h-7" />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t(
                  "These are DOHC phone lines, not Paredes Medical Corporation's office line.",
                  "Estas son líneas telefónicas de DOHC, no la línea de la oficina de Paredes Medical Corporation."
                )}
              </p>
              <ul className="mt-3 flex flex-col gap-1 text-sm">
                <li>
                  {t("DOHC 24/7 Patient Helpline: ", "Línea de ayuda para pacientes de DOHC, 24/7: ")}
                  <a href={DOHC.helplineHref} className="inline-flex min-h-11 items-center font-bold text-brand-navy underline underline-offset-4">
                    {DOHC.helplineDisplay}
                  </a>
                </li>
                <li>
                  {t("DOHC main line (Call Us First), for DOHC Immediate Care hours or locations: ", "Línea principal de DOHC (Call Us First), para horarios o ubicaciones de atención inmediata de DOHC: ")}
                  <a href={DOHC.mainLineHref} className="inline-flex min-h-11 items-center font-bold text-brand-navy underline underline-offset-4">
                    {DOHC.mainLineDisplay}
                  </a>
                </li>
              </ul>
              <a
                href={DOHC.contactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-navy underline underline-offset-4 hover:text-brand-teal"
              >
                {t("DOHC contact page", "Página de contacto de DOHC")}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Block>

          {/* Media. Dec 11 (Diana): the "Podcast videos, pending" card and the Dropbox review note are hidden
              until the episodes are on YouTube and ready to embed. The three Viviendo Sano videos stay. */}
          <div id="media" className="mt-12 scroll-mt-24">
            <h2 className={h2}>{t("Media", "Multimedia")}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {t(
                "Watch educational videos featuring Dr. Paredes.",
                "Vea videos educativos con el Dr. Paredes."
              )}
            </p>
          </div>
          {/* Dec 10: Viviendo Sano videos (full width, below the Media block) */}
          <MediaVideos />

          {/* Dec 11 (Diana): 13 educational flyers (PDFs), EN/ES pairs grouped */}
          <div className="mt-12">
            <EducationalFlyers />
          </div>

          {/* Stay connected: image left */}
          <Block
            image={
              <SectionImage
                src="/images/stock/istock-comp-2096495180.webp"
                alt={t("A smiling older woman using her phone", "Una señora mayor sonriente usando su teléfono")}
                stockComp
              />
            }
          >
            <h2 className={h2}>{t("Stay Connected", "Manténgase en contacto")}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {t(
                "Follow us on Instagram, Facebook, and TikTok for office news, health education, and community updates.",
                "Síganos en Instagram, Facebook y TikTok para conocer las novedades de nuestra oficina, información de salud y actividades en la comunidad."
              )}
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button asChild variant="outline" className="min-h-11 border-brand-navy text-brand-navy hover:bg-brand-navy/5">
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram className="mr-2 h-4 w-4" aria-hidden="true" />
                  {SITE.instagramHandle}
                </a>
              </Button>
              <Button asChild variant="outline" className="min-h-11 border-brand-navy text-brand-navy hover:bg-brand-navy/5">
                <a
                  href={SITE.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("Paredes Medical on Facebook (opens in a new tab)", "Paredes Medical en Facebook (se abre en una pestaña nueva)")}
                >
                  <Facebook className="mr-2 h-4 w-4" aria-hidden="true" />
                  Facebook
                </a>
              </Button>
              <Button asChild variant="outline" className="min-h-11 border-brand-navy text-brand-navy hover:bg-brand-navy/5">
                <a
                  href={SITE.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("Paredes Medical on TikTok (opens in a new tab)", "Paredes Medical en TikTok (se abre en una pestaña nueva)")}
                >
                  <TikTokIcon className="mr-2 h-4 w-4" />
                  TikTok
                </a>
              </Button>
            </div>

            <p className="mt-4 leading-relaxed text-muted-foreground">
              {t(
                "For appointments, medication requests, or questions about your care, please call our office. Social media messages are not a channel for medical care.",
                "Para citas, solicitudes de medicamentos o preguntas sobre su atención, llame a nuestra oficina. Los mensajes en redes sociales no son un medio para recibir atención médica."
              )}
            </p>
          </Block>
        </div>
      </section>

      <section className="bg-brand-teal">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 py-14 text-center text-accent-foreground">
          <Button asChild size="lg" className="min-h-12 bg-brand-red text-destructive-foreground hover:bg-brand-red/90">
            <a href={SITE.phoneHref}>
              <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
              {t("Call", "Llame al")} {SITE.phoneDisplay}
            </a>
          </Button>
          <p className="text-sm text-accent-foreground/90">
            {t("If you are experiencing a medical emergency, call 911.", "Si tiene una emergencia médica, llame al 911.")}
          </p>
        </div>
      </section>
    </div>
  )
}
