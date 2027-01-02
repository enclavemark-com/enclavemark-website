/**
 * Central business and contact configuration.
 *
 * Everything the team may need to change without touching page code lives here.
 * Values marked "env" are read from environment variables (see .env.example) so they
 * can differ between preview and production without a code change.
 */

const env = (value: string | undefined, fallback = "") => (value && value.trim()) || fallback;

export const site = {
  name: "Enclavemark",
  /** Brand tagline. Kept in English across all languages as part of the brand mark. */
  tagline: "Managed Residential Excellence",
  url: env(process.env.NEXT_PUBLIC_SITE_URL, "https://www.enclavemark.in").replace(/\/$/, ""),

  /** Public contact email shown on the site (env). */
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL, "enclavemark@gmail.com"),
  /** Support email (env). Defaults to the contact email. */
  supportEmail: env(
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL,
    env(process.env.NEXT_PUBLIC_CONTACT_EMAIL, "enclavemark@gmail.com"),
  ),
  /** Public phone number for display, e.g. "+91 98765 43210" (env). Hidden when empty. */
  phone: env(process.env.NEXT_PUBLIC_PHONE),
  /** WhatsApp number in international format, digits only, e.g. "919876543210" (env). */
  whatsappNumber: env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER).replace(/\D/g, ""),

  instagramUrl: "https://www.instagram.com/enclavemarkindia",
  instagramHandle: "@enclavemarkindia",

  // Short company link (LinkedIn redirects the company number to the page). Swap in the
  // readable /company/<name> address if the page has one.
  linkedinUrl: "https://www.linkedin.com/company/144195947",
  linkedinLabel: "Enclavemark on LinkedIn",

  facebookUrl: "https://www.facebook.com/people/Enclavemark/61597466856091/",
  facebookLabel: "Enclavemark on Facebook",

  /** Store listings (env). The App Store badge is hidden until its URL is set; Google Play defaults to the live listing. */
  playStoreUrl: env(
    process.env.NEXT_PUBLIC_PLAY_STORE_URL,
    "https://play.google.com/store/apps/details?id=com.enclavemark.app",
  ),
  appStoreUrl: env(process.env.NEXT_PUBLIC_APP_STORE_URL),

  /**
   * Business details shown in the footer and legal pages.
   * WhatsApp Business verification and payment-gateway KYC check that these match the
   * registered business, so update them once the company is registered.
   */
  legalName: env(process.env.NEXT_PUBLIC_LEGAL_NAME, "Enclavemark"),
  address: env(process.env.NEXT_PUBLIC_BUSINESS_ADDRESS),
  /** Grievance officer (Indian IT Rules / DPDP Act). Defaults to the contact email. */
  grievanceEmail: env(
    process.env.NEXT_PUBLIC_GRIEVANCE_EMAIL,
    env(process.env.NEXT_PUBLIC_CONTACT_EMAIL, "enclavemark@gmail.com"),
  ),

  mediaKitPath: "/media-kit/enclavemark-media-kit.pdf",
  /** Date shown as "Last updated" on legal pages. */
  legalUpdated: "25 November 2026",
} as const;

export function whatsappLink(message: string) {
  if (!site.whatsappNumber) return null;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const storesLive = {
  play: Boolean(site.playStoreUrl),
  apple: Boolean(site.appStoreUrl),
};
