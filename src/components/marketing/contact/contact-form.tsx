"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { validateInquiry, type InquiryErrors } from "@/lib/inquiry";
import { track } from "@/lib/analytics";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm({
  labels,
  services,
  locale,
}: {
  labels: Dictionary["contact"]["form"];
  services: { id: string; title: string }[];
  locale: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<InquiryErrors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const found = validateInquiry(data);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("contact_form_submit", { service: data.service || "unspecified" });
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-3xl border border-sage/40 bg-forest/40 p-8 text-lg leading-relaxed">
        {labels.success}
      </div>
    );
  }

  const msg = (k: keyof InquiryErrors) => (errors[k] ? labels[errors[k]!] : undefined);

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <Field label={labels.name} name="name" autoComplete="name" required error={msg("name")} />
      <Field label={labels.email} name="email" type="email" autoComplete="email" required error={msg("email")} />
      <Field label={labels.company} name="company" autoComplete="organization" className="sm:col-span-2" />

      <SelectField label={labels.service} name="service" placeholder={labels.servicePlaceholder}>
        {services.map((s) => (
          <option key={s.id} value={s.title}>
            {s.title}
          </option>
        ))}
        <option value={labels.serviceOther}>{labels.serviceOther}</option>
      </SelectField>
      <SelectField label={labels.budget} name="budget" placeholder={labels.budgetPlaceholder}>
        {labels.budgets.map((b) => (
          <option key={b} value={b}>
            {b}
          </option>
        ))}
      </SelectField>

      <div className="sm:col-span-2">
        <label htmlFor="message" className="block text-sm text-ivory/80">
          {labels.message} <span className="text-seal" aria-hidden>*</span>
        </label>
        <p id="message-hint" className="mt-1 text-xs text-ivory/45">
          {labels.messageHint}
        </p>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-hint message-error" : "message-hint"}
          className={inputClass(!!errors.message, "mt-2 resize-y")}
        />
        {errors.message ? <FieldError id="message-error">{msg("message")}</FieldError> : null}
      </div>

      {/* Honeypot, hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-ivory/45">{labels.consent}</p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-ivory px-7 font-medium text-ink transition-colors hover:bg-white disabled:opacity-60"
        >
          {status === "sending" ? labels.sending : labels.submit}
        </button>
      </div>
      <p role="alert" className="text-sm text-[#e8a28f] sm:col-span-2 empty:hidden">
        {status === "error" ? labels.error : ""}
      </p>
    </form>
  );
}

function inputClass(invalid: boolean, extra = "") {
  return `w-full rounded-xl border bg-ivory/[0.04] px-4 py-3 text-ivory placeholder:text-ivory/30 transition-colors focus:border-ivory/60 focus:outline-none ${
    invalid ? "border-[#e8a28f]" : "border-ivory/15"
  } ${extra}`;
}

function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-2 text-xs text-[#e8a28f]">
      {children}
    </p>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  error,
  autoComplete,
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
  autoComplete?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="block text-sm text-ivory/80">
        {label} {required ? <span className="text-seal" aria-hidden>*</span> : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputClass(!!error, "mt-2")}
      />
      {error ? <FieldError id={`${name}-error`}>{error}</FieldError> : null}
    </div>
  );
}

function SelectField({
  label,
  name,
  placeholder,
  children,
}: {
  label: string;
  name: string;
  placeholder: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm text-ivory/80">
        {label}
      </label>
      <select id={name} name={name} defaultValue="" className={inputClass(false, "mt-2 appearance-none bg-charcoal")}>
        <option value="">{placeholder}</option>
        {children}
      </select>
    </div>
  );
}
