import { siteContent } from "@/content/site-content";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/8 bg-white/95 shadow-sm backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-10">
        <a href="#inicio" className="font-display text-base tracking-[0.16em] text-[var(--color-ink)] sm:text-lg">
          {siteContent.academyName}
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-5 lg:flex">
          {siteContent.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contacto"
          className="inline-flex items-center rounded-full bg-[var(--color-red)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-red-strong)]"
        >
          Consultar
        </a>
      </div>
    </header>
  );
}
