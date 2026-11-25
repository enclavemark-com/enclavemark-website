"use client";

import { useId, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { LANGUAGES, ROLES } from "@/lib/leads/spec";
import { FormGrid, SelectField, TextAreaField, TextField } from "./fields";
import { FormShell } from "./FormShell";
import { useLeadForm } from "./useLeadForm";

type CustomerType = "demo" | "quote" | "contact";

/**
 * Customer lead form used for Book a Demo, Request a Quote and Contact.
 * Fields follow the brief: name, role, society, city, flats, phone, email, language, message.
 */
export function LeadForm({
  type: initialType,
  toggle,
  intent,
  locale,
  f,
  title,
  text,
}: {
  type: CustomerType;
  /** Contact page: lets the visitor switch between "Book a demo" and "Ask a question" */
  toggle?: { demo: string; contact: string };
  intent?: string;
  locale: string;
  f: Dictionary["forms"];
  title?: string;
  text?: string;
}) {
  const [type, setType] = useState<CustomerType>(initialType);
  const formId = useId();
  const form = useLeadForm({ type, intent, locale, f });
  const submitLabel = type === "demo" ? f.submitDemo : type === "quote" ? f.submitQuote : f.submitContact;
  const opt = f.optional;

  return (
    <div>
      {toggle && !form.success ? (
        <div role="radiogroup" className="mb-4 inline-flex rounded-2xl border border-line bg-surface p-1">
          {(["demo", "contact"] as const).map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={type === value}
              onClick={() => setType(value)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                type === value ? "bg-surface-2 text-fg shadow" : "text-muted hover:text-fg"
              }`}
            >
              {toggle[value]}
            </button>
          ))}
        </div>
      ) : null}

      <FormShell
        f={f}
        locale={locale}
        title={title}
        text={text}
        submitLabel={submitLabel}
        state={form}
        onSubmit={form.onSubmit}
        successMessage={f.success[type]}
      >
        <FormGrid>
          <TextField formId={formId} name="name" label={f.fields.name} placeholder={f.placeholders.name} autoComplete="name" required error={form.message("name")} />
          <SelectField
            formId={formId}
            name="role"
            label={f.fields.role}
            placeholder={f.select}
            options={ROLES.map((r) => ({ value: r, label: f.roles[r] }))}
            required
            error={form.message("role")}
          />
          <TextField formId={formId} name="societyName" label={f.fields.societyName} placeholder={f.placeholders.societyName} autoComplete="organization" required error={form.message("societyName")} />
          <TextField formId={formId} name="city" label={f.fields.city} placeholder={f.placeholders.city} autoComplete="address-level2" required error={form.message("city")} />
          <TextField
            formId={formId}
            name="flats"
            label={f.fields.flats}
            optionalLabel={type === "quote" ? undefined : opt}
            placeholder={f.placeholders.flats}
            inputMode="numeric"
            required={type === "quote"}
            error={form.message("flats")}
          />
          <TextField formId={formId} name="phone" type="tel" label={f.fields.phone} placeholder={f.placeholders.phone} autoComplete="tel" inputMode="tel" required error={form.message("phone")} />
          <TextField formId={formId} name="email" type="email" label={f.fields.email} placeholder={f.placeholders.email} autoComplete="email" required error={form.message("email")} />
          <SelectField
            formId={formId}
            name="language"
            label={f.fields.language}
            placeholder={f.select}
            options={LANGUAGES.map((l) => ({ value: l, label: f.languages[l] }))}
            defaultValue={locale}
            required
            error={form.message("language")}
          />
          <TextAreaField formId={formId} name="message" label={f.fields.message} optionalLabel={opt} placeholder={f.placeholders.message} className="sm:col-span-2" error={form.message("message")} />
        </FormGrid>
      </FormShell>
    </div>
  );
}
