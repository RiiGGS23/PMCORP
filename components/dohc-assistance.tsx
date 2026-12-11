"use client"

import { Phone, Headphones, ExternalLink, AlertTriangle } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { SITE, DOHC } from "@/lib/site"
import { DohcLogo } from "@/components/dohc-logo"

// After-hours assistance block. Dec 11 2026 (Diana): new intro copy (NurseCom), 911 line directly under
// the intro, DOHC Immediate Care hours on the Call Us First card, pending boxes removed.
// Phone numbers and descriptions for the DOHC cards come only from DOHC's contact page.
// Hours below are DOHC Immediate Care's (given by Diana), never Paredes Medical's.
const DOHC_PRIVACY_NOTICE_URL =
  "https://www.mydohc.com/app/files/public/6bca2619-ad75-478b-834e-7c5c021e6149/DOHC-Notice-Privacy-Practices_112519.pdf"

const IMMEDIATE_CARE_HOURS = [
  { en: "Sunday", es: "Domingo", hoursEn: "9:00 AM \u2013 7:00 PM", hoursEs: "9:00\u00a0a.\u00a0m. \u2013 7:00\u00a0p.\u00a0m." },
  { en: "Monday", es: "Lunes", hoursEn: "8:00 AM \u2013 8:00 PM", hoursEs: "8:00\u00a0a.\u00a0m. \u2013 8:00\u00a0p.\u00a0m." },
  { en: "Tuesday", es: "Martes", hoursEn: "8:00 AM \u2013 8:00 PM", hoursEs: "8:00\u00a0a.\u00a0m. \u2013 8:00\u00a0p.\u00a0m." },
  { en: "Wednesday", es: "Miércoles", hoursEn: "8:00 AM \u2013 8:00 PM", hoursEs: "8:00\u00a0a.\u00a0m. \u2013 8:00\u00a0p.\u00a0m." },
  { en: "Thursday", es: "Jueves", hoursEn: "8:00 AM \u2013 8:00 PM", hoursEs: "8:00\u00a0a.\u00a0m. \u2013 8:00\u00a0p.\u00a0m." },
  { en: "Friday", es: "Viernes", hoursEn: "8:00 AM \u2013 8:00 PM", hoursEs: "8:00\u00a0a.\u00a0m. \u2013 8:00\u00a0p.\u00a0m." },
  { en: "Saturday", es: "Sábado", hoursEn: "9:00 AM \u2013 7:00 PM", hoursEs: "9:00\u00a0a.\u00a0m. \u2013 7:00\u00a0p.\u00a0m." },
]

export function DohcAssistance({ id }: { id?: string }) {
  const { t } = useLanguage()
  return (
    <section id={id} className="scroll-mt-24 bg-secondary">
      <div className="mx-auto max-w-5xl px-4 py-14 md:py-16">
        <div className="mb-8 text-center">
          <h2 className="text-balance text-3xl font-bold text-brand-navy">
            {t("When Our Office Is Closed", "Cuando nuestra oficina está cerrada")}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            {t("Call our office at ", "Llame a nuestra oficina al ")}
            <a
              href={SITE.phoneHref}
              className="font-bold text-brand-navy underline underline-offset-4 hover:text-brand-teal"
            >
              {SITE.phoneDisplay}
            </a>
            {t(
              " for after-hours assistance, including evenings, weekends, and holidays. Our after-hours service is provided by NurseCom.",
              " para recibir asistencia fuera del horario de atención, incluso por las noches, los fines de semana y los días festivos. Nuestro servicio fuera de horario es proporcionado por NurseCom."
            )}
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            {t(
              "Desert Oasis Healthcare (DOHC) also offers the following services for its members.",
              "Desert Oasis Healthcare (DOHC) también ofrece los siguientes servicios para sus miembros."
            )}
          </p>
          {/* Dec 11 (Diana): 911 line sits right under the intro, before the DOHC phone numbers. */}
          <p className="mt-5 flex items-center justify-center gap-2 text-center font-semibold text-brand-navy">
            <AlertTriangle className="h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
            {t(
              "If you are experiencing a medical emergency, call 911.",
              "Si tiene una emergencia médica, llame al 911."
            )}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6 shadow-sm">
            {/* Dec 10: the redundant "DOHC" text label next to the logo was removed. */}
            <div className="flex justify-end">
              <DohcLogo />
            </div>
            <h3 className="text-xl font-bold text-brand-navy">
              {t("DOHC 24/7 Patient Helpline", "Línea de ayuda para pacientes de DOHC, 24/7")}
            </h3>
            <a
              href={DOHC.helplineHref}
              className="inline-flex min-h-12 items-center gap-2 self-start rounded-lg bg-brand-navy px-5 text-lg font-bold text-white hover:bg-brand-navy/90"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {DOHC.helplineDisplay}
            </a>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t(
                "If our office is closed, you can call the DOHC 24/7 Patient Helpline to get help with questions about your health and determining appointments, 24 hours a day, 7 days a week.",
                "Si nuestra oficina está cerrada, puede llamar a la línea de ayuda para pacientes de DOHC para recibir ayuda con preguntas sobre su salud y para determinar citas, las 24 horas del día, los 7 días de la semana."
              )}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t(
                "If you have questions after discharge from a hospital or a skilled nursing facility, call the helpline to reach a DOHC case management representative.",
                "Si tiene preguntas después de salir de un hospital o de un centro de enfermería especializada, llame a la línea de ayuda para comunicarse con un representante de administración de casos de DOHC."
              )}
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6 shadow-sm">
            {/* Dec 10: the redundant "DOHC" text label next to the logo was removed. */}
            <div className="flex justify-end">
              <DohcLogo />
            </div>
            <h3 className="flex items-center gap-2 text-xl font-bold text-brand-navy">
              <Headphones className="h-5 w-5 text-brand-teal" aria-hidden="true" />
              {t("DOHC Immediate Care: Call Us First", "Atención inmediata de DOHC: Call Us First")}
            </h3>
            <a
              href={DOHC.mainLineHref}
              className="inline-flex min-h-12 items-center gap-2 self-start rounded-lg bg-brand-navy px-5 text-lg font-bold text-white hover:bg-brand-navy/90"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {DOHC.mainLineDisplay}
            </a>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t(
                "Call the DOHC main line (\u201cCall Us First\u201d) to verify DOHC Immediate Care hours or locations.",
                "Llame a la línea principal de DOHC (\u201cCall Us First\u201d) para verificar los horarios o las ubicaciones de atención inmediata (Immediate Care) de DOHC."
              )}
            </p>
            {/* Dec 11 (Diana): DOHC Immediate Care hours. These are DOHC's hours, not Paredes Medical's. */}
            <div className="rounded-lg border border-border bg-secondary p-4">
              <h4 className="text-sm font-bold uppercase tracking-wide text-brand-navy">
                {t("DOHC Immediate Care Hours of Operation", "Horario de atención de DOHC Immediate Care")}
              </h4>
              <dl className="mt-2 divide-y divide-border text-sm">
                {IMMEDIATE_CARE_HOURS.map((d) => (
                  <div key={d.en} className="flex items-baseline justify-between gap-4 py-1.5">
                    <dt className="font-semibold text-brand-navy">{t(d.en, d.es)}</dt>
                    <dd className="text-right text-muted-foreground">{t(d.hoursEn, d.hoursEs)}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-xs italic text-muted-foreground">
                {t(
                  "These are DOHC Immediate Care hours, not the hours of our office.",
                  "Este es el horario de DOHC Immediate Care, no el horario de nuestra oficina."
                )}
              </p>
            </div>
            <a
              href={DOHC.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-navy underline underline-offset-4 hover:text-brand-teal"
            >
              {t("DOHC contact page", "Página de contacto de DOHC")}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          <a
            href={DOHC_PRIVACY_NOTICE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 font-semibold text-brand-navy underline underline-offset-4 hover:text-brand-teal"
          >
            {t("Read our Notice of Privacy Practices", "Lea nuestro Aviso de Prácticas de Privacidad")}
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">{t("(PDF, opens in a new tab)", "(PDF, se abre en una pestaña nueva)")}</span>
          </a>
        </p>
      </div>
    </section>
  )
}
