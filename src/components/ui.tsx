import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ComponentType, ReactNode, SVGProps } from "react";
import { Check } from "lucide-react";

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl", className)}>
      {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
      <Tag
        className={cn(
          "font-bold text-fg",
          Tag === "h1" ? "text-4xl sm:text-5xl lg:text-[3.5rem]" : "text-3xl sm:text-4xl",
        )}
      >
        {title}
      </Tag>
      {subtitle ? <p className="mt-4 text-lg text-muted">{subtitle}</p> : null}
    </div>
  );
}

/** Page header used at the top of inner pages. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <section className="glow border-b border-line/60">
      <div className="container-x py-16 sm:py-20 lg:py-24">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} subtitle={subtitle} />
        {children ? <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div> : null}
      </div>
    </section>
  );
}

type Variant = "primary" | "secondary" | "outline";

export function ButtonLink({
  variant = "primary",
  size,
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: "sm" }) {
  return <Link className={cn("btn", `btn-${variant}`, size === "sm" && "btn-sm", className)} {...props} />;
}

const wellTones = {
  brand: "bg-brand-deep text-brand",
  success: "bg-success-deep text-success",
  violet: "bg-violet-deep text-violet",
  danger: "bg-danger-deep text-danger",
  amber: "bg-amber-deep text-amber",
} as const;
export type Tone = keyof typeof wellTones;

/** Round icon "well", the same treatment the app uses for quick actions. */
export function IconWell({
  icon: Icon,
  tone = "brand",
  size = "md",
  className,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  tone?: Tone;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dims = { sm: "size-10 [&>svg]:size-5", md: "size-12 [&>svg]:size-6", lg: "size-16 [&>svg]:size-8" }[size];
  return (
    <span className={cn("inline-flex shrink-0 items-center justify-center rounded-full", wellTones[tone], dims, className)}>
      <Icon aria-hidden="true" strokeWidth={1.75} />
    </span>
  );
}

export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-success-deep text-success">
            <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
          </span>
          <span className="text-fg/90">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** A phone bezel around a real app screenshot. */
export function PhoneFrame({
  src,
  alt,
  preload = false,
  sizes = "(min-width: 1024px) 300px, (min-width: 640px) 40vw, 70vw",
  className,
  children,
}: {
  src?: string;
  alt?: string;
  /** Replaces the single screenshot, e.g. an animated stack of screens */
  children?: ReactNode;
  preload?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      // theme-dark: app screenshots are dark, so the frame stays dark in light mode too
      className={cn(
        "theme-dark relative rounded-[2.5rem] border border-line-2 bg-[#05080c] p-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]",
        className,
      )}
    >
      <div className="overflow-hidden rounded-[2rem] bg-bg">
        <div className="flex items-center justify-between px-6 pb-1 pt-2.5 text-[11px] font-semibold text-fg/80" aria-hidden="true">
          <span>9:41</span>
          <span className="h-4 w-16 rounded-full bg-[#05080c]" />
          <span className="flex items-center gap-1">
            <span className="h-2 w-3 rounded-[2px] bg-fg/70" />
            <span className="h-2.5 w-5 rounded-[3px] border border-fg/70" />
          </span>
        </div>
        <div className="relative aspect-[720/1496]">
          {children ??
            (src ? <Image src={src} alt={alt ?? ""} fill sizes={sizes} preload={preload} className="object-cover object-top" /> : null)}
        </div>
      </div>
    </div>
  );
}

/** Simple FAQ accordion built on <details>: accessible and works without JavaScript. */
export function Faq({ items, className }: { items: { q: string; a: string }[]; className?: string }) {
  return (
    <div className={cn("divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface", className)}>
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex items-start justify-between gap-4 px-5 py-5 text-left font-semibold text-fg sm:px-7">
            <span>{item.q}</span>
            <span
              className="mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-deep text-brand transition-transform group-open:rotate-45"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="px-5 pb-6 text-muted sm:px-7">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Numbered steps in a responsive row. */
export function Steps({ items, className }: { items: { title: string; text: string }[]; className?: string }) {
  return (
    <ol
      className={cn(
        "grid gap-4",
        items.length >= 5 ? "sm:grid-cols-2 lg:grid-cols-5" : items.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3",
        className,
      )}
    >
      {items.map((step, i) => (
        <li key={step.title} className="card relative p-6">
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand-deep font-display text-lg font-bold text-brand">
            {i + 1}
          </span>
          <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
          <p className="mt-1.5 text-muted">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
