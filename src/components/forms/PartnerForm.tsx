"use client";

import { useId, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { EXPERIENCE, SERVICE_CATEGORIES } from "@/lib/leads/spec";
import { CheckboxField, FormGrid, SelectField, TextAreaField, TextField } from "./fields";
import { FormShell } from "./FormShell";
import { useLeadForm } from "./useLeadForm";

/** Service-provider application. Stored separately from customer leads and tagged "Partner". */
export function PartnerForm({
  locale,
  f,
  categories,
  title,
  text,
}: {
  locale: string;
  f: Dictionary["forms"];
  categories: Dictionary["serviceCategories"];
  title?: string;
  text?: string;
}) {
  const formId = useId();
  const [category, setCategory] = useState("");
  const [sameAsPhone, setSameAsPhone] = useState(true);
  const form = useLeadForm({
    type: "partner",
    locale,
    f,
    transform: (v) => (sameAsPhone ? { ...v, whatsapp: v.phone } : v),
  });
  const opt = f.optional;

  return (
    <FormShell
      f={f}
      locale={locale}
      title={title}
      text={text}
      submitLabel={f.submitPartner}
      state={form}
      onSubmit={form.onSubmit}
      successMessage={f.success.partner}
    >
      <FormGrid>
        <TextField formId={formId} name="name" label={f.fields.name} placeholder={f.placeholders.name} autoComplete="name" required error={form.message("name")} />
        <TextField formId={formId} name="businessName" label={f.fields.businessName} optionalLabel={opt} placeholder={f.placeholders.businessName} autoComplete="organization" error={form.message("businessName")} />
        <SelectField
          formId={formId}
          name="category"
          label={f.fields.category}
          placeholder={f.select}
          options={SERVICE_CATEGORIES.map((c) => ({ value: c, label: c === "other" ? f.otherCategory : categories[c] }))}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
          error={form.message("category")}
        />
        <SelectField
          formId={formId}
          name="experience"
          label={f.fields.experience}
          placeholder={f.select}
          options={EXPERIENCE.map((x) => ({ value: x, label: f.experience[x] }))}
          required
          error={form.message("experience")}
        />
        {category === "other" ? (
          <TextField
            formId={formId}
            name="otherService"
            label={f.fields.otherService}
            placeholder={f.placeholders.otherService}
            required
            className="sm:col-span-2"
            error={form.message("otherService")}
          />
        ) : null}
        <TextField formId={formId} name="areas" label={f.fields.areas} placeholder={f.placeholders.areas} required className="sm:col-span-2" error={form.message("areas")} />
        <TextField formId={formId} name="phone" type="tel" label={f.fields.phone} placeholder={f.placeholders.phone} autoComplete="tel" inputMode="tel" required error={form.message("phone")} />
        <div>
          {sameAsPhone ? null : (
            <TextField formId={formId} name="whatsapp" type="tel" label={f.fields.whatsapp} placeholder={f.placeholders.phone} inputMode="tel" error={form.message("whatsapp")} />
          )}
          <CheckboxField
            formId={formId}
            name="sameAsPhone"
            label={f.fields.sameAsPhone}
            checked={sameAsPhone}
            onChange={(e) => setSameAsPhone(e.target.checked)}
            className={sameAsPhone ? "sm:pt-9" : "mt-3"}
          />
        </div>
        <TextField formId={formId} name="email" type="email" label={f.fields.email} placeholder={f.placeholders.email} autoComplete="email" required error={form.message("email")} />
        <TextField formId={formId} name="website" label={f.fields.website} optionalLabel={opt} placeholder={f.placeholders.website} error={form.message("website")} />
        <TextField formId={formId} name="portfolio" label={f.fields.portfolio} optionalLabel={opt} placeholder={f.placeholders.portfolio} className="sm:col-span-2" error={form.message("portfolio")} />
        <TextAreaField formId={formId} name="message" label={f.fields.message} optionalLabel={opt} placeholder={f.placeholders.message} className="sm:col-span-2" error={form.message("message")} />
        <CheckboxField formId={formId} name="consent" label={f.fields.consent} required className="sm:col-span-2" error={form.message("consent")} />
      </FormGrid>
    </FormShell>
  );
}
