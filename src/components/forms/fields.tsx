"use client";

import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/components/ui";

type Common = {
  formId: string;
  name: string;
  label: string;
  error?: string;
  optionalLabel?: string;
  className?: string;
};

function FieldWrap({
  formId,
  name,
  label,
  error,
  optionalLabel,
  className,
  children,
}: Common & { children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={`${formId}-${name}`} className="field-label">
        {label}
        {optionalLabel ? <span className="ml-1 font-normal text-subtle">({optionalLabel})</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${formId}-${name}-error`} className="mt-1.5 text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const a11y = (formId: string, name: string, error?: string) => ({
  id: `${formId}-${name}`,
  name,
  "aria-invalid": error ? (true as const) : undefined,
  "aria-describedby": error ? `${formId}-${name}-error` : undefined,
});

export function TextField({
  formId,
  name,
  label,
  error,
  optionalLabel,
  className,
  ...input
}: Common & Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "id">) {
  return (
    <FieldWrap formId={formId} name={name} label={label} error={error} optionalLabel={optionalLabel} className={className}>
      <input className="input" {...a11y(formId, name, error)} {...input} />
    </FieldWrap>
  );
}

export function SelectField({
  formId,
  name,
  label,
  error,
  optionalLabel,
  className,
  options,
  placeholder,
  ...select
}: Common & {
  options: { value: string; label: string }[];
  placeholder: string;
} & Omit<SelectHTMLAttributes<HTMLSelectElement>, "name" | "id">) {
  return (
    <FieldWrap formId={formId} name={name} label={label} error={error} optionalLabel={optionalLabel} className={className}>
      <select className="input" {...a11y(formId, name, error)} {...select}>
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </FieldWrap>
  );
}

export function TextAreaField({
  formId,
  name,
  label,
  error,
  optionalLabel,
  className,
  ...textarea
}: Common & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "name" | "id">) {
  return (
    <FieldWrap formId={formId} name={name} label={label} error={error} optionalLabel={optionalLabel} className={className}>
      <textarea className="input" rows={4} {...a11y(formId, name, error)} {...textarea} />
    </FieldWrap>
  );
}

export function CheckboxField({
  formId,
  name,
  label,
  error,
  className,
  ...input
}: Omit<Common, "optionalLabel"> & Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "id" | "type">) {
  return (
    <div className={className}>
      <label htmlFor={`${formId}-${name}`} className="flex cursor-pointer items-start gap-3 text-sm text-fg/90">
        <input
          type="checkbox"
          className="mt-0.5 size-5 shrink-0 cursor-pointer rounded-md accent-[#8bbde5]"
          {...a11y(formId, name, error)}
          {...input}
        />
        <span>{label}</span>
      </label>
      {error ? (
        <p id={`${formId}-${name}-error`} className="mt-1.5 text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Hidden field that only bots fill in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name="website_url" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

export function FormGrid({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("grid gap-5 sm:grid-cols-2", className)}>{children}</div>;
}
