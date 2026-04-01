"use client";

import { FormEvent, useState } from "react";

import { siteContent } from "@/content/site-content";
import { cn, isEmail } from "@/lib/utils";
import { SectionHeading } from "@/components/landing/section-heading";
import { SurfacePanel } from "@/components/landing/surface-panel";
import { TurnstileWidget } from "@/components/landing/turnstile-widget";

type FormValues = {
  name: string;
  email: string;
  whatsapp: string;
  message: string;
  company: string;
};

const initialValues: FormValues = {
  name: "",
  email: "",
  whatsapp: "",
  message: "",
  company: "",
};

export function ContactForm() {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [resetSignal, setResetSignal] = useState(0);

  function updateField(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "", form: "" }));
  }

  function validateClientSide() {
    const nextErrors: Record<string, string> = {};

    if (values.name.trim().length < 2) {
      nextErrors.name = "Ingresa un nombre valido.";
    }

    if (!isEmail(values.email.trim())) {
      nextErrors.email = "Ingresa un email valido.";
    }

    if (values.whatsapp.trim().length < 6) {
      nextErrors.whatsapp = "Ingresa un WhatsApp valido.";
    }

    if (values.message.trim().length < 10) {
      nextErrors.message = "Escribe al menos 10 caracteres.";
    }

    if (siteKey && !turnstileToken) {
      nextErrors.form = "Completa la verificacion anti-spam.";
    }

    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");

    const nextErrors = validateClientSide();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          turnstileToken,
        }),
      });

      const result = (await response.json()) as {
        message?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok) {
        setErrors(result.errors ?? {});
        setFeedback(result.message ?? "No se pudo enviar la consulta.");
        setStatus("error");
        setResetSignal((current) => current + 1);
        return;
      }

      setValues(initialValues);
      setTurnstileToken("");
      setFeedback(siteContent.contact.successMessage);
      setStatus("success");
      setResetSignal((current) => current + 1);
    } catch {
      setStatus("error");
      setFeedback("Ocurrio un error inesperado. Intenta nuevamente en unos minutos.");
      setResetSignal((current) => current + 1);
    }
  }

  return (
    <section id="contacto" className="px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
      <SurfacePanel className="mx-auto max-w-7xl p-6 sm:p-8 lg:p-12">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow="Contacto"
              title={siteContent.contact.title}
              description={siteContent.contact.description}
            />
            <div className="glass-soft mt-6 rounded-[1.35rem] p-5 text-sm leading-7 text-[var(--color-muted)] sm:mt-8 sm:p-6">
              <p>Contanos que nivel te interesa, si preferis clases grupales o individuales y en que horarios te gustaria cursar.</p>
              <p className="mt-3">Vamos a responderte con la informacion necesaria para ayudarte a elegir la mejor opcion.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              <Field
                label="Nombre"
                name="name"
                value={values.name}
                error={errors.name}
                autoComplete="name"
                onChange={(value) => updateField("name", value)}
              />
              <Field
                label="Email"
                name="email"
                type="email"
                value={values.email}
                error={errors.email}
                autoComplete="email"
                onChange={(value) => updateField("email", value)}
              />
            </div>

            <Field
              label="WhatsApp"
              name="whatsapp"
              value={values.whatsapp}
              error={errors.whatsapp}
              autoComplete="tel"
              onChange={(value) => updateField("whatsapp", value)}
            />

            <label className="hidden" aria-hidden="true">
              <span>Empresa</span>
              <input
                tabIndex={-1}
                autoComplete="off"
                name="company"
                value={values.company}
                onChange={(event) => updateField("company", event.target.value)}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-[var(--color-ink)]">Mensaje</span>
              <textarea
                name="message"
                rows={6}
                value={values.message}
                onChange={(event) => updateField("message", event.target.value)}
                aria-invalid={Boolean(errors.message)}
                className={cn(
                  "glass-input w-full rounded-[1.5rem] px-4 py-3.5 text-sm outline-none transition",
                  errors.message ? "border-[var(--color-red)]" : "focus:border-[var(--color-red)]",
                )}
                placeholder="Cuentanos que te interesa y nos pondremos en contacto."
              />
              {errors.message ? <p className="mt-2 text-sm text-[var(--color-red)]">{errors.message}</p> : null}
            </label>

            {siteKey ? (
              <div className="glass-soft rounded-[1.35rem] px-4 py-4">
                <TurnstileWidget
                  siteKey={siteKey}
                  onTokenChange={setTurnstileToken}
                  resetSignal={resetSignal}
                />
                {errors.form ? <p className="mt-2 text-sm text-[var(--color-red)]">{errors.form}</p> : null}
              </div>
            ) : (
              errors.form ? <p className="text-sm text-[var(--color-red)]">{errors.form}</p> : null
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--color-red)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--color-red-strong)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "loading" ? "Enviando..." : "Enviar consulta"}
            </button>

            {feedback ? (
              <p
                className={cn(
                  "rounded-[1.25rem] px-4 py-3 text-sm",
                  status === "success"
                    ? "bg-[rgba(26,94,63,0.08)] text-[var(--color-success)]"
                    : "bg-[rgba(188,28,39,0.08)] text-[var(--color-red)]",
                )}
              >
                {feedback}
              </p>
            ) : null}
          </form>
        </div>
      </SurfacePanel>
    </section>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  value: string;
  error?: string;
  autoComplete?: string;
  onChange: (value: string) => void;
};

function Field({ label, name, type = "text", value, error, autoComplete, onChange }: FieldProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-[var(--color-ink)]">{label}</span>
      <input
        type={type}
        name={name}
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        className={cn(
          "glass-input min-h-12 w-full rounded-[1.5rem] px-4 py-3.5 text-sm outline-none transition",
          error ? "border-[var(--color-red)]" : "focus:border-[var(--color-red)]",
        )}
      />
      {error ? <p className="mt-2 text-sm text-[var(--color-red)]">{error}</p> : null}
    </label>
  );
}
