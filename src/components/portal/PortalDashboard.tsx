"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LogoMark } from "@/components/icons";
import { LeadDrawer } from "./LeadDrawer";
import { STATUSES, StatusPill, TAGS, TAG_LABEL, TypePill, api, digits, patchLead, timeAgo, type Lead } from "./bits";

type Filters = { tag: string; status: string; q: string; sort: string };
type Data = { items: Lead[]; counts: { tags: Record<string, number>; statuses: Record<string, number> }; latestId: number };

const POLL_MS = 15_000;
const SEEN_KEY = "portal-seen-id";

function toQuery(f: Filters) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(f)) if (v && !(k === "sort" && v === "newest")) p.set(k, v);
  return p;
}

export function PortalDashboard() {
  const params = useSearchParams();
  const [filters, setFilters] = useState<Filters>(() => ({
    tag: params.get("tag") ?? "",
    status: params.get("status") ?? "",
    q: params.get("q") ?? "",
    sort: params.get("sort") ?? "newest",
  }));
  const [search, setSearch] = useState(filters.q);
  const [selectedId, setSelectedId] = useState<number | null>(() => Number(params.get("lead")) || null);
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<"db" | "network" | null>(null);
  const [seenId, setSeenId] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const requestRef = useRef(0);

  /* ---------- Loading + live updates ---------- */

  const load = useCallback(async (f: Filters) => {
    const request = ++requestRef.current;
    try {
      const json = await api<Data & { ok: boolean; error?: string }>(`/api/portal/leads?${toQuery(f)}`, { cache: "no-store" });
      if (!json || request !== requestRef.current) return; // signed out, or a newer request is in flight
      if (!json.ok) {
        setError(json.error === "db_not_configured" ? "db" : "network");
        return;
      }
      setError(null);
      setData({ items: json.items, counts: json.counts, latestId: json.latestId });
      setNow(Date.now());
      setSeenId((current) => {
        if (current !== null) return current;
        const stored = Number(localStorage.getItem(SEEN_KEY));
        // First visit ever: nothing counts as new
        return Number.isFinite(stored) && stored > 0 ? stored : json.latestId;
      });
    } catch {
      if (request === requestRef.current) setError("network");
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => load(filters), 0);
    const timer = setInterval(() => document.visibilityState === "visible" && load(filters), POLL_MS);
    const onFocus = () => load(filters);
    window.addEventListener("focus", onFocus);
    return () => {
      clearTimeout(id);
      clearInterval(timer);
      window.removeEventListener("focus", onFocus);
    };
  }, [filters, load]);

  // Debounced search box
  useEffect(() => {
    const id = setTimeout(() => setFilters((f) => (f.q === search ? f : { ...f, q: search })), 300);
    return () => clearTimeout(id);
  }, [search]);

  // Keep the URL in sync so a filtered view or one request can be bookmarked / shared with the team
  useEffect(() => {
    const p = toQuery(filters);
    if (selectedId) p.set("lead", String(selectedId));
    const qs = p.toString();
    window.history.replaceState(null, "", qs ? `/portal?${qs}` : "/portal");
  }, [filters, selectedId]);

  /* ---------- "New" requests ---------- */

  const newCount = useMemo(() => {
    if (!data || seenId === null || data.latestId <= seenId) return 0;
    return data.items.filter((i) => i.id > seenId).length || data.latestId - seenId;
  }, [data, seenId]);

  useEffect(() => {
    document.title = newCount ? `(${newCount}) Leads portal` : "Leads portal | Enclavemark";
  }, [newCount]);

  const markAllSeen = () => {
    if (!data) return;
    localStorage.setItem(SEEN_KEY, String(data.latestId));
    setSeenId(data.latestId);
  };

  /* ---------- Updates ---------- */

  const replaceLead = (lead: Lead) => {
    setData((d) => (d ? { ...d, items: d.items.map((i) => (i.id === lead.id ? lead : i)) } : d));
    load(filters); // refresh counts
  };
  const removeLead = (id: number) => {
    setSelectedId(null);
    setData((d) => (d ? { ...d, items: d.items.filter((i) => i.id !== id) } : d));
    load(filters);
  };
  const setFilter = (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch }));

  const items = data?.items ?? [];
  const index = items.findIndex((i) => i.id === selectedId);
  const selected = index >= 0 ? items[index] : null;
  const exportHref = `/api/portal/export?${toQuery(filters)}`;
  const hasFilters = Boolean(filters.q || filters.status || filters.tag);

  async function logout() {
    await fetch("/api/portal/auth/logout", { method: "POST" });
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/portal/login");
  }

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <LogoMark className="size-9 shrink-0" />
            <div>
              <h1 className="text-lg font-bold leading-tight">Leads portal</h1>
              <p className="text-xs text-muted">
                {data ? `${data.counts.tags.all} request${data.counts.tags.all === 1 ? "" : "s"}` : "Loading…"} · updates every 15 s
              </p>
            </div>
          </div>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <a className="btn btn-secondary btn-sm" href={exportHref}>
              Export to Excel (.csv)
            </a>
            <button type="button" className="btn btn-outline btn-sm" onClick={logout}>
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {newCount > 0 ? (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand/30 bg-brand-deep px-4 py-3">
            <p className="font-semibold text-brand">
              {newCount} new request{newCount === 1 ? "" : "s"} since your last visit
            </p>
            <button type="button" className="btn btn-primary btn-sm" onClick={markAllSeen}>
              Mark all as seen
            </button>
          </div>
        ) : null}

        {/* Who it is from */}
        <div role="tablist" aria-label="Request type" className="flex gap-2 overflow-x-auto pb-1">
          {[{ key: "", label: "All", n: data?.counts.tags.all }, ...TAGS.map((t) => ({ key: t, label: TAG_LABEL[t], n: data?.counts.tags[t] }))].map((t) => (
            <button
              key={t.label}
              type="button"
              role="tab"
              aria-selected={filters.tag === t.key}
              onClick={() => setFilter({ tag: t.key })}
              className="chip shrink-0"
            >
              {t.label}
              <span className="opacity-70">{t.n ?? "–"}</span>
            </button>
          ))}
        </div>

        {/* Progress */}
        <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Status">
          <button type="button" aria-pressed={filters.status === ""} onClick={() => setFilter({ status: "" })} className={statusChip(filters.status === "")}>
            Any status
          </button>
          {STATUSES.map((s) => (
            <button key={s} type="button" aria-pressed={filters.status === s} onClick={() => setFilter({ status: s })} className={statusChip(filters.status === s)}>
              {s} <span className="opacity-70">{data?.counts.statuses[s] ?? "–"}</span>
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
          <input
            type="search"
            className="input"
            placeholder="Search name, society, city, phone, email or LD-0001…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search"
          />
          <select className="input sm:w-44" value={filters.sort} onChange={(e) => setFilter({ sort: e.target.value })} aria-label="Sort">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>

        <div className="mt-6">
          {error === "db" ? (
            <SetupDatabase />
          ) : error === "network" && !data ? (
            <p className="card p-6 text-muted">Couldn&apos;t load requests. Check your connection; it will retry automatically.</p>
          ) : !data ? (
            <div className="grid gap-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="card h-24 animate-pulse" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <p className="card p-10 text-center text-muted">
              {hasFilters ? "Nothing matches these filters." : "No requests yet. Demo, quote, partner and advertiser forms from the website will appear here."}
            </p>
          ) : (
            <ul className="grid gap-3">
              {items.map((lead) => (
                <li key={lead.id}>
                  <Row
                    lead={lead}
                    isNew={seenId !== null && lead.id > seenId}
                    now={now}
                    onOpen={() => setSelectedId(lead.id)}
                    onStatus={async (status) => {
                      const updated = await patchLead(lead.id, { status });
                      if (updated) replaceLead(updated);
                    }}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>

      {selected ? (
        <LeadDrawer
          key={selected.id}
          lead={selected}
          onClose={() => setSelectedId(null)}
          onChange={replaceLead}
          onDelete={removeLead}
          onPrev={index > 0 ? () => setSelectedId(items[index - 1].id) : undefined}
          onNext={index < items.length - 1 ? () => setSelectedId(items[index + 1].id) : undefined}
        />
      ) : null}
    </div>
  );
}

const statusChip = (on: boolean) =>
  `rounded-full border px-3 py-1 text-sm ${on ? "border-transparent bg-brand-deep font-semibold text-brand" : "border-line-2 text-muted hover:border-brand hover:text-fg"}`;

function Row({
  lead,
  isNew,
  now,
  onOpen,
  onStatus,
}: {
  lead: Lead;
  isNew: boolean;
  now: number;
  onOpen: () => void;
  onStatus: (status: Lead["status"]) => void;
}) {
  const place = [lead.org, lead.location].filter(Boolean).join(" · ");
  return (
    <article className="card flex flex-col gap-3 p-4 transition-colors hover:border-brand/40 sm:flex-row sm:items-center sm:gap-5">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={onOpen} className="font-mono text-sm font-semibold text-brand hover:underline">
            {lead.code}
          </button>
          <TypePill type={lead.type} />
          {isNew ? <span className="tag bg-success-deep text-success">New</span> : null}
          <span className="text-xs text-muted">{timeAgo(lead.created_at, now)}</span>
        </div>
        <button type="button" onClick={onOpen} className="mt-1.5 block max-w-full text-left">
          <span className="block truncate text-lg font-semibold">{lead.name || "No name"}</span>
          {place ? <span className="block truncate text-sm text-muted">{place}</span> : null}
        </button>
        <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {lead.phone ? (
            <a href={`tel:+${digits(lead.phone)}`} className="text-brand hover:underline">
              {lead.phone}
            </a>
          ) : null}
          {lead.email ? (
            <a href={`mailto:${lead.email}`} className="truncate text-muted hover:text-fg hover:underline">
              {lead.email}
            </a>
          ) : null}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
        <StatusPill status={lead.status} />
        <select className="input !min-h-9 w-36 !py-1 text-sm" value={lead.status} onChange={(e) => onStatus(e.target.value as Lead["status"])} aria-label={`Status of ${lead.code}`}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
    </article>
  );
}

function SetupDatabase() {
  return (
    <div className="card border-amber/30 p-6 sm:p-8">
      <h2 className="text-xl font-bold">Connect a database</h2>
      <p className="mt-2 text-muted">The portal needs a Postgres database to store requests. On Vercel:</p>
      <ol className="mt-4 list-decimal space-y-1.5 pl-5 text-sm">
        <li>
          Open the project → <strong>Storage</strong> → <strong>Create Database</strong> → choose <strong>Neon (Postgres)</strong>.
        </li>
        <li>
          Connect it to this project. Vercel adds <code className="text-brand">DATABASE_URL</code> automatically.
        </li>
        <li>Redeploy. The table is created on first use.</li>
      </ol>
    </div>
  );
}
