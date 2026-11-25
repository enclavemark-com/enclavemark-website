/**
 * Browser-only analytics helpers (import from Client Components). GA4 and Meta Pixel scripts are only loaded after the visitor accepts
 * the cookie notice (see components/layout/Analytics.tsx). Until then these calls are no-ops.
 */

type Gtag = (...args: unknown[]) => void;
type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    fbq?: Fbq;
    dataLayer?: unknown[];
  }
}

const CONSENT_KEY = "em-consent";
export const CONSENT_EVENT = "em-consent-change";

export type Consent = "granted" | "denied";

export function getConsent(): Consent | null {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function setConsent(value: Consent) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage unavailable (private mode): the banner simply shows again next visit */
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function track(event: string, params?: Record<string, string | number | boolean>) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
}

export type LeadKind = "demo" | "quote" | "contact" | "partner" | "advertiser";

/** Form submissions are tracked separately per form type, as required by the brief. */
export function trackLead(kind: LeadKind) {
  track(`${kind}_form_submit`, { lead_type: kind });
  track("generate_lead", { lead_type: kind });
  window.fbq?.("track", "Lead", { content_category: kind });
}

export function trackWhatsApp(location: string) {
  track("whatsapp_click", { location });
  window.fbq?.("track", "Contact", { content_category: "whatsapp" });
}

export function trackStoreBadge(store: "google_play" | "app_store", location: string) {
  track("store_badge_click", { store, location });
}
