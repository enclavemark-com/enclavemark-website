"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isLocale } from "@/i18n/config";

export default function NotFound() {
  const segment = usePathname()?.split("/")[1];
  const locale = isLocale(segment) ? segment : "en";
  return (
    <section className="glow">
      <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-display text-7xl font-extrabold text-brand">404</p>
        <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
        <p className="mt-3 max-w-md text-muted">The page you are looking for does not exist or has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={`/${locale}`} className="btn btn-primary">
            Back to home
          </Link>
          <Link href={`/${locale}/contact`} className="btn btn-outline">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
