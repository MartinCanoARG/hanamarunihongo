import { siteContent } from "@/content/site-content";
import { SurfacePanel } from "@/components/landing/surface-panel";

export function SiteFooter() {
  return (
    <footer className="px-4 py-8 pb-24 sm:px-6 sm:py-10 sm:pb-10 lg:px-10">
      <SurfacePanel className="mx-auto max-w-7xl p-6 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-xl text-[var(--color-ink)] sm:text-2xl">{siteContent.academyName}</p>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--color-muted)]">
              Academia de idioma y cultura japonesa con una propuesta cercana y profesional.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--color-muted)] sm:gap-3">
            {siteContent.footer.links.map((link) => (
              <a key={link.href} href={link.href} className="rounded-full px-3 py-2 transition hover:bg-white/55 hover:text-[var(--color-ink)]">
                {link.label}
              </a>
            ))}
            <a href={siteContent.footer.whatsapp} target="_blank" rel="noreferrer" className="rounded-full px-3 py-2 transition hover:bg-white/55 hover:text-[var(--color-ink)]">
              WhatsApp
            </a>
            <a href={siteContent.footer.instagram} target="_blank" rel="noreferrer" className="rounded-full px-3 py-2 transition hover:bg-white/55 hover:text-[var(--color-ink)]">
              Instagram
            </a>
            <a href={siteContent.footer.facebook} target="_blank" rel="noreferrer" className="rounded-full px-3 py-2 transition hover:bg-white/55 hover:text-[var(--color-ink)]">
              Facebook
            </a>
          </div>
        </div>

        <div className="mt-6 border-t border-black/6 pt-6 text-sm text-[var(--color-muted)]">
          <p>© {new Date().getFullYear()} {siteContent.academyName}. Todos los derechos reservados.</p>
        </div>
      </SurfacePanel>
    </footer>
  );
}
