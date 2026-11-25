"use client";

import Link from "next/link";
import type { FormEvent, ReactNode } from "react";
import { CircleCheck, Download, Loader2 } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Honeypot } from "./fields";
import { Turnstile } from "./Turnstile";

export function FormShell({
  f,
  locale,
  title,
  text,
  submitLabel,
  state,
  onSubmit,
  successMessage,
  successExtra,
  children,
}: {
  f: Dictionary["forms"];
  locale: string;
  title?: string;
  text?: string;
  submitLabel: string;
  state: {
    sending: boolean;
    success: boolean;
    emailed: boolean;
    formKey: number;
    formError: string | null;
    reset: () => void;
  };
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  successMessage: string;
  successExtra?: ReactNode;
  children: ReactNode;
}) {
  if (state.success) {
    return (
      <div className="card p-8 text-center sm:p-12" role="status" aria-live="polite">
        <span className="mx-auto inline-flex size-16 items-center justify-center rounded-full bg-success-deep text-success">
          <CircleCheck className="size-8" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-2xl font-bold">{f.success.title}</h3>
        <p className="mx-auto mt-3 max-w-md text-muted">{successMessage}</p>
        {state.emailed ? <p className="mt-2 text-sm text-subtle">{f.success.emailNote}</p> : null}
        {successExtra ? <div className="mt-6">{successExtra}</div> : null}
        <button type="button" onClick={state.reset} className="btn btn-outline btn-sm mt-8">
          {f.success.again}
        </button>
      </div>
    );
  }

  return (
    <div className="card p-6 sm:p-8">
      {title ? <h3 className="text-2xl font-bold">{title}</h3> : null}
      {text ? <p className="mt-2 text-muted">{text}</p> : null}
      <form key={state.formKey} noValidate onSubmit={onSubmit} className={title || text ? "relative mt-7" : "relative"}>
        <Honeypot />
        {children}
        <div className="mt-6">
          <Turnstile />
        </div>
        {state.formError ? (
          <p className="mt-4 rounded-xl border border-danger/40 bg-danger-deep px-4 py-3 text-sm text-fg" role="alert">
            {state.formError}
          </p>
        ) : null}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button type="submit" disabled={state.sending} className="btn btn-primary w-full px-8 disabled:opacity-70 sm:w-auto">
            {state.sending ? (
              <>
                <Loader2 className="size-4.5 animate-spin" aria-hidden="true" />
                {f.sending}
              </>
            ) : (
              submitLabel
            )}
          </button>
          <p className="text-xs text-subtle sm:max-w-[16rem] sm:text-right">
            <Link href={`/${locale}/privacy-policy`} className="hover:text-muted hover:underline">
              {f.privacyNote}
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}

export function MediaKitButton({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} download className="btn btn-primary">
      <Download className="size-4.5" aria-hidden="true" />
      {label}
    </a>
  );
}
