"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight } from "lucide-react";
import { CheckList, PhoneFrame, cn } from "@/components/ui";

type Role = { id: string; tab: string; title: string; intro: string; benefits: string[]; screen: string };

/** Accessible tabs (arrow keys move between roles) for Committee / Resident / Visitor / Guard. */
export function RoleTabs({ roles, link }: { roles: Role[]; link: { href: string; label: string } }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + roles.length) % roles.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const role = roles[active];

  return (
    <div>
      <div role="tablist" aria-label={link.label} onKeyDown={onKeyDown} className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
        {roles.map((r, i) => (
          <button
            key={r.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${r.id}`}
            aria-selected={i === active}
            aria-controls={`${baseId}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className="chip shrink-0 px-5 py-2.5 text-base"
          >
            {r.tab}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${role.id}`}
        className="card mt-8 grid items-center gap-10 overflow-hidden p-6 sm:p-10 md:grid-cols-[1.3fr_1fr]"
      >
        <div>
          <h3 className="text-2xl font-bold sm:text-3xl">{role.title}</h3>
          <p className="mt-2 text-lg text-muted">{role.intro}</p>
          <CheckList items={role.benefits} className="mt-6" />
          <Link href={link.href} className="mt-8 inline-flex items-center gap-2 font-semibold text-brand hover:underline">
            {link.label}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className={cn("mx-auto w-full max-w-[240px]")}>
          <PhoneFrame src={role.screen} alt={role.title} sizes="240px" />
        </div>
      </div>
    </div>
  );
}
