// frontend/src/lib/analytics.ts
// وحدة التتبع التسويقي والتحويلات (GA4 / GTM DataLayer / Meta Pixel)
// مهيأة للعمل فور وضع المعرّفات VITE_GA4_ID أو VITE_META_PIXEL_ID في ملف البيئة .env

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

let initialized = false;

export function initAnalytics(): void {
  if (typeof window === "undefined" || initialized) return;
  initialized = true;

  window.dataLayer = window.dataLayer || [];

  const ga4Id = (import.meta.env.VITE_GA4_ID as string | undefined)?.trim();
  if (ga4Id && !document.getElementById("khuta-ga4-script")) {
    const script = document.createElement("script");
    script.id = "khuta-ga4-script";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    document.head.appendChild(script);

    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push({ args });
    };
    window.gtag("js", new Date());
    window.gtag("config", ga4Id, { send_page_view: false });
  }

  const metaPixelId = (import.meta.env.VITE_META_PIXEL_ID as string | undefined)?.trim();
  if (metaPixelId && !window.fbq) {
    const n: any = function (...args: unknown[]) {
      n.callMethod ? n.callMethod(...args) : n.queue.push(args);
    };
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    window.fbq = n;

    const pixelScript = document.createElement("script");
    pixelScript.async = true;
    pixelScript.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(pixelScript);

    window.fbq("init", metaPixelId);
    window.fbq("track", "PageView");
  }
}

export function trackPageView(pagePath: string, pageTitle: string): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "page_view",
    page_path: pagePath,
    page_title: pageTitle,
    timestamp: new Date().toISOString(),
  });
  if (typeof window.gtag === "function") {
    window.gtag("event", "page_view", {
      page_path: pagePath,
      page_title: pageTitle,
    });
  }
}

export function trackLeadEvent(
  eventName: "generate_lead" | "select_problem" | "add_to_bundle" | "copy_proposal_link",
  params: Record<string, unknown> = {}
): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
    timestamp: new Date().toISOString(),
  });

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
  if (typeof window.fbq === "function" && eventName === "generate_lead") {
    window.fbq("track", "Lead", params);
  }
}
