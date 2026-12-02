"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { STATUSES, TYPE_LABEL, api, digits, fullDate, patchLead, type Lead, type LeadDetail } from "./bits";

/** Full details of one request, with call / WhatsApp / email shortcuts, status and team notes. */
export function LeadDrawer({
  lead,
  onClose,
  onChange,
  onDelete,
  onPrev,
  onNext,
}: {
  lead: Lead;
  onClose: () => void;
  onChange: (lead: Lead) => void;
  onDelete: (id: number) => void;
  onPrev?: () => void;
  onNext?: () => void;
}) {
  const [detail, setDetail] = useState<LeadDetail | null>(null);
  const [failed, setFailed] = useState(false);
  const [notes, setNotes] = useState(lead.notes);
  const [notesState, setNotesState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    api<{ ok?: boolean; lead?: LeadDetail }>(`/api/portal/leads/${lead.id}`, { cache: "no-store" }).then((d) => {
      if (cancelled) return;
      if (d?.ok && d.lead) setDetail(d.lead);
      else setFailed(true);
    });
    return () => {
      cancelled = true;
    };
  }, [lead.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "TEXTAREA") return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, onPrev, onNext]);

  async function setStatus(status: Lead["status"]) {
    setBusy(true);
    const updated = await patchLead(lead.id, { status });
    setBusy(false);
    if (updated) onChange(updated);
  }

  async function saveNotes() {
    if (notes === lead.notes) return;
    setNotesState("saving");
    const updated = await patchLead(lead.id, { notes });
    if (updated) {
      onChange(updated);
      setNotesState("saved");
    } else {
      setNotesState("error");
    }
  }

  async function remove() {
    if (!confirm(`Delete ${lead.code} (${lead.name || "no name"})? This can't be undone.`)) return;
    const res = await fetch(`/api/portal/leads/${lead.id}`, { method: "DELETE" });
    if (res.ok) onDelete(lead.id);
  }

  const phone = digits(lead.phone);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={`${lead.code} details`}>
      <button type="button" aria-label="Close" className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" onClick={onClose} />
      <aside className="relative flex h-full w-full max-w-2xl flex-col border-l border-line bg-bg shadow-2xl shadow-shadow">
        <header className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-semibold text-brand">{lead.code}</span>
            <span className="text-sm text-muted">· {fullDate(lead.created_at)}</span>
          </div>
          <div className="flex items-center gap-1">
            <button type="button" className="btn btn-outline btn-sm" onClick={onPrev} disabled={!onPrev} aria-label="Previous">
              ←
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={onNext} disabled={!onNext} aria-label="Next">
              →
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={onClose} aria-label="Close">
              ✕
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          <p className="eyebrow">{TYPE_LABEL[lead.type] ?? lead.type} request</p>
          <h2 className="mt-1 text-2xl font-bold">{lead.name || "No name"}</h2>
          {lead.org ? <p className="text-muted">{lead.org}</p> : null}

          <div className="mt-4 flex flex-wrap gap-2">
            {phone ? (
              <>
                <a href={`tel:+${phone}`} className="btn btn-primary btn-sm">
                  <Phone className="size-4" aria-hidden="true" />
                  Call
                </a>
                <a href={`https://wa.me/${phone}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                  <MessageCircle className="size-4 text-whatsapp" aria-hidden="true" />
                  WhatsApp
                </a>
              </>
            ) : null}
            {lead.email ? (
              <a href={`mailto:${lead.email}`} className="btn btn-outline btn-sm">
                Email
              </a>
            ) : null}
          </div>

          <section className="card mt-5 p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">What they sent</h3>
            {failed ? (
              <p className="mt-3 text-danger">Couldn&apos;t load the details. Close this and try again.</p>
            ) : !detail ? (
              <div className="mt-4 space-y-3" aria-busy="true">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="h-5 animate-pulse rounded bg-surface-2" />
                ))}
              </div>
            ) : (
              <dl className="mt-3 grid grid-cols-[max-content_1fr] gap-x-5 gap-y-2.5">
                {detail.details.map((row) => (
                  <div key={row.label} className="contents">
                    <dt className="text-sm text-muted">{row.label}</dt>
                    <dd className="min-w-0 break-words whitespace-pre-wrap">
                      {row.kind === "phone" ? (
                        <a href={`tel:+${digits(row.value)}`} className="text-brand hover:underline">
                          {row.value}
                        </a>
                      ) : row.kind === "email" ? (
                        <a href={`mailto:${row.value}`} className="text-brand hover:underline">
                          {row.value}
                        </a>
                      ) : row.kind === "link" ? (
                        <a href={row.value} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
                          {row.value}
                        </a>
                      ) : (
                        row.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </section>

          <div className="mt-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Status</p>
            <div className="flex flex-wrap gap-2">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={busy}
                  aria-pressed={lead.status === s}
                  onClick={() => setStatus(s)}
                  className={`rounded-full border px-3.5 py-1.5 text-sm ${
                    lead.status === s ? "border-transparent bg-brand font-semibold text-on-brand" : "border-line-2 hover:border-brand"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="notes" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted">
              Team notes
            </label>
            <textarea
              id="notes"
              rows={4}
              className="input"
              placeholder="Call outcome, next step, who is handling it…"
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                setNotesState("idle");
              }}
              onBlur={saveNotes}
            />
            <div className="mt-2 flex items-center gap-3">
              <button type="button" className="btn btn-secondary btn-sm" onClick={saveNotes} disabled={notes === lead.notes}>
                Save notes
              </button>
              <span className="text-sm text-muted" aria-live="polite">
                {notesState === "saving" ? "Saving…" : notesState === "saved" ? "Saved" : notesState === "error" ? "Couldn't save" : ""}
              </span>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-[max-content_1fr] gap-x-5 gap-y-1.5 text-sm">
            <dt className="text-muted">Received</dt>
            <dd>{fullDate(lead.created_at)}</dd>
            <dt className="text-muted">Website language</dt>
            <dd>{lead.locale || "Unknown"}</dd>
            <dt className="text-muted">Sent from</dt>
            <dd className="break-all">{lead.page || "Unknown"}</dd>
          </dl>

          <div className="mt-8 border-t border-line pt-5">
            <button type="button" className="btn btn-outline btn-sm !border-danger/40 !text-danger hover:!bg-danger-deep" onClick={remove}>
              Delete request
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
