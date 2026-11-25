"use client";

import { useId } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { AD_TYPES, BUDGETS, INDUSTRIES } from "@/lib/leads/spec";
import { CheckboxField, FormGrid, SelectField, TextAreaField, TextField } from "./fields";
import { FormShell, MediaKitButton } from "./FormShell";
import { useLeadForm } from "./useLeadForm";

/** Advertiser enquiry. Stored separately and tagged "Advertiser"; unlocks the media kit download. */
export function AdvertiserForm({
  locale,
  f,
  title,
  text,
  mediaKit,
}: {
  locale: string;
  f: Dictionary["forms"];
  title?: string;
  text?: string;
  mediaKit: { href: string; label: string };
}) {
  const formId = useId();
  const form = useLeadForm({ type: "advertiser", locale, f });
  const opt = f.optional;

  return (
    <FormShell
      f={f}
      locale={locale}
      title={title}
      text={text}
      submitLabel={f.submitAdvertiser}
      state={form}
      onSubmit={form.onSubmit}
      successMessage={f.success.advertiser}
      successExtra={form.submitted.mediaKit ? <MediaKitButton href={mediaKit.href} label={mediaKit.label} /> : null}
    >
      <FormGrid>
        <TextField formId={formId} name="brand" label={f.fields.brand} placeholder={f.placeholders.brand} autoComplete="organization" required error={form.message("brand")} />
        <TextField formId={formId} name="contactPerson" label={f.fields.contactPerson} placeholder={f.placeholders.name} autoComplete="name" required error={form.message("contactPerson")} />
        <TextField formId={formId} name="designation" label={f.fields.designation} optionalLabel={opt} placeholder={f.placeholders.designation} autoComplete="organization-title" error={form.message("designation")} />
        <SelectField
          formId={formId}
          name="industry"
          label={f.fields.industry}
          placeholder={f.select}
          options={INDUSTRIES.map((i) => ({ value: i, label: f.industries[i] }))}
          required
          error={form.message("industry")}
        />
        <TextField formId={formId} name="phone" type="tel" label={f.fields.phone} placeholder={f.placeholders.phone} autoComplete="tel" inputMode="tel" required error={form.message("phone")} />
        <TextField formId={formId} name="email" type="email" label={f.fields.email} placeholder={f.placeholders.email} autoComplete="email" required error={form.message("email")} />
        <TextField formId={formId} name="target" label={f.fields.target} placeholder={f.placeholders.target} required className="sm:col-span-2" error={form.message("target")} />
        <SelectField
          formId={formId}
          name="adType"
          label={f.fields.adType}
          placeholder={f.select}
          options={AD_TYPES.map((a) => ({ value: a, label: f.adTypes[a] }))}
          required
          error={form.message("adType")}
        />
        <SelectField
          formId={formId}
          name="budget"
          label={f.fields.budget}
          optionalLabel={opt}
          placeholder={f.select}
          options={BUDGETS.map((b) => ({ value: b, label: f.budgets[b] }))}
          error={form.message("budget")}
        />
        <TextAreaField formId={formId} name="message" label={f.fields.message} optionalLabel={opt} placeholder={f.placeholders.message} className="sm:col-span-2" error={form.message("message")} />
        <CheckboxField formId={formId} name="mediaKit" label={f.fields.mediaKit} defaultChecked className="sm:col-span-2" />
      </FormGrid>
    </FormShell>
  );
}
