import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";
import { site } from "@/lib/site";
import { LogoMark } from "@/components/icons";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu, NavLink } from "./MobileMenu";

export function Logo({ locale, className }: { locale: Locale; className?: string }) {
  return (
    <Link href={`/${locale}`} className={className} aria-label={`${site.name}, home`}>
      <span className="flex items-center gap-2.5">
        <LogoMark className="size-9 shrink-0" />
        <span className="font-display text-xl font-bold tracking-tight text-fg max-xs:text-lg">{site.name}</span>
      </span>
    </Link>
  );
}

export function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  const p = (path: string) => `/${locale}${path}`;
  const product = [
    { href: p("/features"), label: t.nav.features },
    { href: p("/who-its-for"), label: t.nav.whoItsFor },
    { href: p("/how-it-works"), label: t.nav.howItWorks },
    { href: p("/download"), label: t.nav.download },
  ];
  const main = [
    { href: p("/pricing"), label: t.nav.pricing },
    { href: p("/services"), label: t.nav.services },
    { href: p("/partner-with-us"), label: t.nav.partner },
    { href: p("/advertise-with-us"), label: t.nav.advertise },
  ];
  const themeLabels = { toLight: t.common.lightMode, toDark: t.common.darkMode };
  const company = [
    { href: p("/about"), label: t.nav.about },
    { href: p("/contact"), label: t.nav.contact },
    { href: p("/support"), label: t.nav.support },
  ];

  return (
    // The blur lives on a ::before layer: backdrop-filter on the header itself would trap the
    // fixed mobile menu inside the header bar.
    <header className="sticky top-0 z-50 border-b border-line/70 before:absolute before:inset-0 before:-z-10 before:bg-bg/85 before:backdrop-blur-xl supports-[backdrop-filter]:before:bg-bg/70">
      <div className="flex h-16 w-full items-center gap-2 px-3 sm:gap-3 sm:px-4 lg:h-[4.5rem]">
        <Logo locale={locale} className="shrink-0 rounded-xl" />

        <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-0.5 xl:flex 2xl:gap-3">
          {/* Product dropdown: opens on hover and on keyboard focus */}
          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-[0.925rem] font-medium text-fg/85 hover:bg-surface-2 hover:text-fg"
              aria-haspopup="true"
            >
              {t.nav.product}
              <ChevronDown className="size-4 text-muted transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
            </button>
            <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <ul className="w-60 rounded-2xl border border-line bg-surface p-1.5 shadow-2xl shadow-shadow">
                {product.map((item) => (
                  <li key={item.href}>
                    <NavLink {...item} className="block" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {main.map((item) => (
            <NavLink key={item.href} {...item} />
          ))}
          <NavLink {...company[0]} className="hidden 2xl:block" />
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <div className="hidden sm:block">
            <LanguageSwitcher locale={locale} label={t.common.language} />
          </div>
          <div className="hidden sm:block">
            <ThemeToggle labels={themeLabels} />
          </div>
          <Link href={p("/contact")} className="btn btn-primary btn-sm whitespace-nowrap max-xs:px-2.5 max-xs:text-[0.8rem]">
            <span className="hidden md:inline">{t.common.bookDemo}</span>
            <span className="md:hidden">{t.common.bookDemoShort}</span>
          </Link>
          <div className="xl:hidden">
            <MobileMenu
              locale={locale}
              themeLabels={themeLabels}
              labels={{ menu: t.common.menu, close: t.common.close, language: t.common.language }}
              groups={[
                { title: t.nav.product, items: [...product.slice(0, 3), main[0], product[3]] },
                { title: t.footer.grow, items: main.slice(1) },
                { title: t.footer.company, items: company },
              ]}
              cta={{
                demo: { href: p("/contact"), label: t.common.bookDemo },
                pilot: { href: p("/pricing#get-started"), label: t.common.startPilot },
              }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
