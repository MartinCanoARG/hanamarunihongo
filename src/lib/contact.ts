import { isEmail } from "@/lib/utils";

export type ContactPayload = {
  name: string;
  email: string;
  whatsapp: string;
  message: string;
  turnstileToken: string;
  company?: string;
};

export type ContactValidationResult =
  | { success: true; data: ContactPayload }
  | { success: false; errors: Record<string, string> };

export function validateContactPayload(payload: unknown): ContactValidationResult {
  if (!payload || typeof payload !== "object") {
    return { success: false, errors: { form: "Solicitud inválida." } };
  }

  const input = payload as Record<string, unknown>;

  const data: ContactPayload = {
    name: String(input.name ?? "").trim(),
    email: String(input.email ?? "").trim(),
    whatsapp: String(input.whatsapp ?? "").trim(),
    message: String(input.message ?? "").trim(),
    turnstileToken: String(input.turnstileToken ?? "").trim(),
    company: String(input.company ?? "").trim(),
  };

  const errors: Record<string, string> = {};

  if (!data.name || data.name.length < 2) {
    errors.name = "Ingresá un nombre válido.";
  }

  if (!data.email || !isEmail(data.email)) {
    errors.email = "Ingresá un email válido.";
  }

  if (!data.whatsapp || data.whatsapp.length < 6) {
    errors.whatsapp = "Ingresá un WhatsApp válido.";
  }

  if (!data.message || data.message.length < 10) {
    errors.message = "Contanos un poco más sobre tu consulta.";
  }

  if (process.env.TURNSTILE_SECRET_KEY && !data.turnstileToken) {
    errors.form = "Validá el captcha para continuar.";
  }

  if (data.company) {
    errors.form = "Solicitud inválida.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return { success: true, data };
}

export async function verifyTurnstileToken(token: string, ip?: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    throw new Error("TURNSTILE_SECRET_KEY no está configurada.");
  }

  const body = new URLSearchParams({
    secret,
    response: token,
  });

  if (ip) {
    body.set("remoteip", ip);
  }

  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("No se pudo verificar Turnstile.");
  }

  const result = (await response.json()) as { success?: boolean };
  return Boolean(result.success);
}

export function formatContactMail(payload: ContactPayload) {
  const subject = `Nueva consulta desde ${payload.name} | Hanamaru Nihongo`;
  const lines = [
    `Nombre: ${payload.name}`,
    `Email: ${payload.email}`,
    `WhatsApp: ${payload.whatsapp}`,
    "",
    "Mensaje:",
    payload.message,
  ];

  const text = lines.join("\n");
  const html = `
    <div style="font-family: Arial, sans-serif; color: #111111; line-height: 1.7;">
      <h2 style="margin-bottom: 16px;">Nueva consulta desde Hanamaru Nihongo</h2>
      <p><strong>Nombre:</strong> ${escapeHtml(payload.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
      <p><strong>WhatsApp:</strong> ${escapeHtml(payload.whatsapp)}</p>
      <p><strong>Mensaje:</strong></p>
      <p style="white-space: pre-line;">${escapeHtml(payload.message)}</p>
    </div>
  `;

  return { subject, text, html };
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
