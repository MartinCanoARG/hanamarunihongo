# Hanamaru Nihongo

Landing institucional para una academia de japones construida con Next.js App Router, TypeScript y Tailwind CSS.

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Resend
- Cloudflare Turnstile

## Instalacion

```bash
npm install
```

## Variables de entorno

Copia `.env.example` a `.env.local` y completa:

```bash
RESEND_API_KEY=
RESEND_FROM_EMAIL=
CONTACT_TO_EMAIL=
TURNSTILE_SECRET_KEY=
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
```

`RESEND_FROM_EMAIL` es opcional. Si no se define, el formulario usa `onboarding@resend.dev`.

## Desarrollo

```bash
npm run dev
```

## Produccion

```bash
npm run typecheck
npm run build
```

## Deploy en Vercel

1. Importa el repositorio en Vercel.
2. Agrega las variables de entorno del bloque anterior.
3. Para habilitar Turnstile en produccion, configura `TURNSTILE_SECRET_KEY` y `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
4. Para envio real con Resend, define `RESEND_API_KEY`, `CONTACT_TO_EMAIL` y un remitente valido en `RESEND_FROM_EMAIL`.

## Estructura editable

- `src/content/site-content.ts`: textos, cursos, FAQ y links.
- `src/components/landing`: secciones visuales reutilizables.
- `src/app/api/contact/route.ts`: endpoint server-side con validacion, Turnstile, honeypot, rate limit simple y envio por Resend.
- `public/hero-bg.jpg`: imagen de fondo principal.
