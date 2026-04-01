import { siteContent } from "@/content/site-content";
import { SectionHeading } from "@/components/landing/section-heading";
import { SurfacePanel } from "@/components/landing/surface-panel";

export function AboutSection() {
  return (
    <section id="academia" className="px-6 py-20 lg:px-10">
      <SurfacePanel className="mx-auto max-w-7xl p-8 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Sobre la academia"
            title={siteContent.about.title}
            description="Una presencia institucional sobria, pensada para transmitir confianza sin sobrecargar la interfaz."
          />

          <div className="space-y-6">
            {siteContent.about.body.map((paragraph) => (
              <p key={paragraph} className="text-base leading-8 text-[var(--color-muted)] sm:text-lg">
                {paragraph}
              </p>
            ))}

            <div className="grid gap-4 pt-3 sm:grid-cols-3">
              {siteContent.about.highlights.map((item) => (
                <div key={item} className="glass-soft rounded-[1.5rem] px-5 py-5">
                  <p className="text-sm font-medium leading-6 text-[var(--color-ink)]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SurfacePanel>
    </section>
  );
}
