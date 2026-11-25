"use client";

import { usePathname } from "next/navigation";
import { trackWhatsApp } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/icons";

/**
 * Floating click-to-chat button shown on every page. Opens WhatsApp with a pre-filled
 * message. If no WhatsApp number is configured yet it falls back to the contact page.
 */
export function WhatsAppButton({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const external = href.startsWith("https://");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={() => trackWhatsApp(pathname)}
      aria-label={label}
      title={label}
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-whatsapp p-3.5 text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.6)] transition-transform hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="size-7" />
      <span className="sr-only">{label}</span>
    </a>
  );
}

/** Inline WhatsApp link with the same tracking, for use inside pages. */
export function WhatsAppLink({
  href,
  location,
  className,
  children,
}: {
  href: string;
  location: string;
  className?: string;
  children: React.ReactNode;
}) {
  const external = href.startsWith("https://");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={() => trackWhatsApp(location)}
      className={className}
    >
      {children}
    </a>
  );
}
