"use client"

import Script from "next/script"
import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { useLanguage } from "@/lib/language-context"

// Cherry patient-financing widgets, AESTHETICS PAGE ONLY (Gustavo, Dec 8 2026: "build it into the
// preview"). Cherry's snippet: /workspace/paredes/cherry/cherry-widgets.html, slug
// paredes-medical-corporation. Colors use the aesthetics palette (rose #E02152, white text 4.66:1);
// fonts use the site font (Inter) instead of Montserrat, so Cherry's Google Fonts link is dropped.
// Cherry's widget.js bundles Spanish (i18n resources en + es, and an in-widget EN/ES picker), so the
// widget uses the site language at load time; switching the site language afterwards does not change
// the widget (it has its own EN/ES picker). No forms of our own are added; Cherry's own UI handles applications.

const CHERRY_SRC = "https://files.withcherry.com/widgets/widget.js"
const FLOATING_MOUNT_ID = "widget-floatingEstimator-mount"

type HwFn = ((...args: unknown[]) => void) & { q?: unknown[][] }
declare global {
  interface Window {
    _hw?: HwFn
    _hw_shared_layout?: HTMLElement | null
  }
}

function cherryConfig(lang: "en" | "es") {
  return {
    debug: false,
    variables: {
      slug: "paredes-medical-corporation",
      name: "Paredes Medical",
      images: [40],
      customLogo: "",
      defaultPurchaseAmount: 750,
      customImage: "",
      imageCategory: "medspa",
      language: lang,
    },
    styles: {
      primaryColor: "#E02152",
      secondaryColor: "#E0215210",
      fontFamily: "Inter",
      headerFontFamily: "Inter",
      floatingEstimator: {
        position: "bottom-right",
        // On phones the site's own floating "Call Now" button sits bottom-right; lift Cherry above it.
        offset: { x: "0px", y: "72px" },
        zIndex: 9999,
        ctaFontFamily: "Inter",
        bodyFontFamily: "Inter",
        ctaColor: "#E02152",
        ctaTextColor: "#FFFFFF",
      },
    },
  }
}

export function CherryWidgets() {
  const { t } = useLanguage()
  const pathname = usePathname()
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (pathname !== "/aesthetics") return
    let cancelled = false
    const attach = () => {
      const hero = heroRef.current
      const shared = window._hw_shared_layout
      if (hero && shared && !hero.contains(shared)) {
        hero.appendChild(shared)
        hero.style.display = ""
      }
    }
    // First visit: the Cherry queue + init calls are set up by the inline next/script below, which
    // Next runs before the widget.js next/script. Nothing to do here.
    if (document.getElementById("_hw")) {
      // Returning by client-side navigation: Cherry already loaded; move its UI back and re-create
      // the floating estimator (removed on leaving).
      attach()
      if (!document.getElementById(FLOATING_MOUNT_ID) && typeof window._hw === "function" && !window._hw.q) {
        try {
          window._hw("floatingEstimator")
        } catch {
          /* ignore */
        }
      }
    }
    const timer = window.setInterval(() => {
      if (cancelled) return
      if (window._hw_shared_layout) {
        attach()
        window.clearInterval(timer)
      }
    }, 300)
    const stop = window.setTimeout(() => window.clearInterval(timer), 20000)
    return () => {
      cancelled = true
      window.clearInterval(timer)
      window.clearTimeout(stop)
      // Leaving the Aesthetics page: remove Cherry's floating estimator so it never shows elsewhere.
      document.getElementById(FLOATING_MOUNT_ID)?.remove()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  if (pathname !== "/aesthetics") return null

  const inlineInit = `(function(){
  try {
    var lang = localStorage.getItem("pmcorp-lang") === "es" ? "es" : "en";
    var w = window;
    w._hw = w._hw || function () { (w._hw.q = w._hw.q || []).push(arguments); };
    var cfg = ${JSON.stringify(cherryConfig("en"))};
    cfg.variables.language = lang;
    w._hw("init", cfg, ["hero","calculator","howitworks","faq"]);
    w._hw("init", cfg, ["floatingEstimator"]);
  } catch (e) {}
})();`

  return (
    <>
      <Script id="cherry-init" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: inlineInit }} />
      <Script id="_hw" src={CHERRY_SRC} strategy="afterInteractive" />
      <div className="flex flex-col gap-4">
        <div ref={heroRef} id="hero" />
        <div id="calculator" />
        <div id="howitworks" />
        <div id="faq" />
        <noscript>
          <p>{t("Payment plans with Cherry are available. Call (760) 972-4704 to ask about financing.", "Hay planes de pago con Cherry disponibles. Llame al (760) 972-4704 para preguntar sobre financiamiento.")}</p>
        </noscript>
      </div>
    </>
  )
}
