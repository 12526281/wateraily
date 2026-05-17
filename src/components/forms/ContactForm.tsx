"use client";

import Link from "next/link";
import { useState } from "react";

type ErrorKey = "email" | "topic" | "message" | "consent";
type Errors = Partial<Record<ErrorKey, string>>;

const FIELD_SELECTORS: Record<ErrorKey, string> = {
  email: "#email",
  topic: 'input[name="topic"]',
  message: "#message",
  consent: "#consent",
};

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  function validate(form: HTMLFormElement): Errors {
    const fd = new FormData(form);
    const next: Errors = {};
    const email = String(fd.get("email") || "").trim();
    if (!email) next.email = "Bitte gib eine E-Mail-Adresse an.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Diese E-Mail sieht ungültig aus.";
    if (!String(fd.get("topic") || "").trim()) next.topic = "Bitte wähle einen Bereich.";
    if (String(fd.get("message") || "").trim().length < 10) next.message = "Mindestens 10 Zeichen.";
    if (!fd.get("consent")) next.consent = "Bitte Datenschutzerklärung bestätigen.";
    return next;
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const next = validate(form);
    setErrors(next);
    const [firstError] = Object.keys(next) as ErrorKey[];
    if (firstError) {
      requestAnimationFrame(() => {
        form.querySelector<HTMLElement>(FIELD_SELECTORS[firstError])?.focus();
      });
      return;
    }
    setStatus("sending");
    setTimeout(() => {
      setStatus("done");
      setErrors({});
      form.reset();
    }, 600);
  }

  if (status === "done") {
    return (
      <div role="status" aria-live="polite">
        <p><strong>Danke für deine Nachricht.</strong> Wir melden uns innerhalb von zwei Werktagen.</p>
        <button type="button" onClick={() => { setStatus("idle"); setErrors({}); }}>Neue Nachricht</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-busy={status === "sending"}>
      <p style={{ fontSize: "0.85rem", color: "#374151" }}>Pflichtfelder sind mit * markiert.</p>

      <Field id="name" label="Name" autoComplete="name" />
      <Field id="email" label="E-Mail *" type="email" autoComplete="email" inputMode="email" required error={errors.email} />

      <fieldset
        aria-describedby={errors.topic ? "topic-err" : undefined}
        style={{ border: "1px solid #d1d5db", padding: "0.75rem" }}
      >
        <legend>Bereich *</legend>
        {[
          ["app", "App"],
          ["abo", "Abo"],
          ["privacy", "Datenschutz"],
          ["accessibility", "Barrierefreiheit"],
        ].map(([value, label]) => (
          <label key={value} style={{ display: "block" }}>
            <input
              type="radio"
              name="topic"
              value={value}
              required
              aria-invalid={errors.topic ? true : undefined}
              aria-describedby={errors.topic ? "topic-err" : undefined}
            /> {label}
          </label>
        ))}
        {errors.topic && <span id="topic-err" style={{ color: "#b91c1c" }}>{errors.topic}</span>}
      </fieldset>

      <p>
        <label htmlFor="message" style={{ display: "block", fontSize: "0.875rem" }}>Deine Nachricht *</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-err" : undefined}
          style={{ width: "100%", padding: "0.4rem" }}
        />
        {errors.message && <span id="message-err" style={{ color: "#b91c1c" }}>{errors.message}</span>}
      </p>

      <p>
        <input
          id="consent"
          type="checkbox"
          name="consent"
          value="1"
          required
          aria-invalid={errors.consent ? true : undefined}
          aria-describedby={errors.consent ? "consent-err" : undefined}
        />{" "}
        <label htmlFor="consent">
          Ich habe die <Link href="/privacy">Datenschutzerklärung</Link> zur Kenntnis genommen. *
        </label>
        {errors.consent && <div id="consent-err" style={{ color: "#b91c1c" }}>{errors.consent}</div>}
      </p>

      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sende …" : "Nachricht senden"}
      </button>
    </form>
  );
}

function Field({
  id, label, error, ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { id: string; label: string; error?: string }) {
  return (
    <p>
      <label htmlFor={id} style={{ display: "block", fontSize: "0.875rem" }}>{label}</label>
      <input
        id={id}
        name={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        style={{ width: "100%", padding: "0.4rem" }}
        {...rest}
      />
      {error && <span id={`${id}-err`} style={{ color: "#b91c1c" }}>{error}</span>}
    </p>
  );
}
