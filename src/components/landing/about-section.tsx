import { siteContent } from "@/content/site-content";
import { SectionHeading } from "@/components/landing/section-heading";
import { SurfacePanel } from "@/components/landing/surface-panel";

export function AboutSection() {
  return (
    <section id="academia" className="px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
      <SurfacePanel className="mx-auto max-w-7xl p-6 sm:p-8 lg:p-12">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Sobre la academia"
            title={siteContent.about.title}
            description="Una propuesta serena y clara para estudiar japones con acompanamiento real."
          />

          <div className="space-y-5 sm:space-y-6">
            {siteContent.about.body.map((paragraph) => (
              <p key={paragraph} className="text-[15px] leading-7 text-[var(--color-muted)] sm:text-base sm:leading-8 lg:text-lg">
                {paragraph}
              </p>
            ))}

            <div className="grid gap-3 pt-2 sm:grid-cols-2 xl:grid-cols-3">
              {siteContent.about.highlights.map((item) => (
                <div key={item} className="glass-soft rounded-[1.35rem] px-4 py-4 sm:px-5 sm:py-5">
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
