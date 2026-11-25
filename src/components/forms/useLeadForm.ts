"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { trackLead } from "@/lib/analytics";
import { LEAD_FIELDS, validateLead, type FieldError, type LeadType, type LeadValues } from "@/lib/leads/spec";
import type { Dictionary } from "@/i18n/dictionaries/en";

type Status = "idle" | "sending" | "success" | "error";
type FormErrorKey = "generic" | "rateLimited" | "verification";

/**
 * Shared submit logic for every lead form: client-side validation (same rules as the server),
 * posting to /api/leads, spam-trap fields, success state and per-form analytics events.
 */
export function useLeadForm({
  type,
  intent,
  locale,
  f,
  transform,
}: {
  type: LeadType;
  intent?: string;
  locale: string;
  f: Dictionary["forms"];
  /** Adjust values before validation (e.g. copy phone into WhatsApp). */
  transform?: (values: LeadValues) => LeadValues;
}) {
  const startedAt = useRef(0);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, FieldError>>({});
  const [formError, setFormError] = useState<FormErrorKey | null>(null);
  const [emailed, setEmailed] = useState(false);
  const [submitted, setSubmitted] = useState<LeadValues>({});
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, [formKey]);

  const message = (name: string) => {
    const e = errors[name];
    return e ? f.errors[e] : undefined;
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    let values: LeadValues = {};
    for (const spec of LEAD_FIELDS[type]) {
      values[spec.name] = spec.kind === "checkbox" ? data.get(spec.name) === "on" : String(data.get(spec.name) ?? "");
    }
    if (transform) values = transform(values);

    const check = validateLead(type, values);
    if (!check.ok) {
      setErrors(check.errors);
      setFormError(null);
      const first = LEAD_FIELDS[type].find((s) => check.errors[s.name]);
      if (first) form.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }

    setErrors({});
    setFormError(null);
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          intent,
          locale,
          page: window.location.pathname,
          startedAt: startedAt.current,
          website_url: data.get("website_url") ?? "",
          turnstileToken: data.get("cf-turnstile-response") ?? "",
          fields: values,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        emailed?: boolean;
        fields?: Record<string, FieldError>;
      };
      if (res.ok && json.ok) {
        setSubmitted(values);
        setEmailed(Boolean(json.emailed));
        setStatus("success");
        trackLead(type);
        return;
      }
      if (json.fields) setErrors(json.fields);
      setFormError(
        json.error === "rate_limited" ? "rateLimited" : json.error === "verification" ? "verification" : json.fields ? null : "generic",
      );
      setStatus("error");
    } catch {
      setFormError("generic");
      setStatus("error");
    }
  }

  function reset() {
    setStatus("idle");
    setErrors({});
    setFormError(null);
    setFormKey((k) => k + 1);
  }

  return {
    status,
    sending: status === "sending",
    success: status === "success",
    emailed,
    submitted,
    formKey,
    formError: formError ? f.errors[formError] : null,
    message,
    onSubmit,
    reset,
  };
}
