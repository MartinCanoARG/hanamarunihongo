import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

import { formatContactMail, validateContactPayload, verifyTurnstileToken } from "@/lib/contact";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  const ip = getRequestIp(request);
  const rateLimitKey = ip ? `contact:${ip}` : "contact:anonymous";
  const rateLimit = checkRateLimit(rateLimitKey);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        message: "Recibimos muchas consultas seguidas desde esta conexión. Intentá nuevamente en un minuto.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": Math.max(1, Math.ceil((rateLimit.resetAt - Date.now()) / 1000)).toString(),
        },
      },
    );
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "Solicitud inválida." }, { status: 400 });
  }

  const validation = validateContactPayload(payload);

  if (!validation.success) {
    return NextResponse.json(
      {
        message: "Revisá los campos marcados e intentá nuevamente.",
        errors: validation.errors,
      },
      { status: 400 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || "Hanamaru Nihongo <onboarding@resend.dev>";
  const shouldVerifyTurnstile = Boolean(
    process.env.TURNSTILE_SECRET_KEY && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
  );

  if (!resendApiKey || !toEmail) {
    return NextResponse.json(
      {
        message: "El formulario no está configurado correctamente en el servidor.",
      },
      { status: 500 },
    );
  }

  try {
    if (shouldVerifyTurnstile) {
      const isTurnstileValid = await verifyTurnstileToken(validation.data.turnstileToken, ip);

      if (!isTurnstileValid) {
        return NextResponse.json(
          {
            message: "No pudimos validar la verificacion anti-spam.",
            errors: {
              form: "Repite la validacion e intenta nuevamente.",
            },
          },
          { status: 400 },
        );
      }
    }

    const resend = new Resend(resendApiKey);
    const email = formatContactMail(validation.data);

    await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject: email.subject,
      text: email.text,
      html: email.html,
      replyTo: validation.data.email,
    });

    return NextResponse.json({
      message: "Consulta enviada correctamente.",
    });
  } catch (error) {
    console.error("Contact form error", error);

    return NextResponse.json(
      {
        message: "No se pudo procesar la consulta en este momento.",
      },
      { status: 500 },
    );
  }
}

function getRequestIp(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() ?? null;
  }

  return request.headers.get("x-real-ip");
}
