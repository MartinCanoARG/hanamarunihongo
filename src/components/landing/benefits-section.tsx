import { siteContent } from "@/content/site-content";
import { SectionHeading } from "@/components/landing/section-heading";
import { SurfacePanel } from "@/components/landing/surface-panel";

export function BenefitsSection() {
  return (
    <section className="px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
      <SurfacePanel className="mx-auto max-w-7xl p-6 sm:p-8 lg:p-12">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Beneficios"
            title={siteContent.benefits.title}
            description="Una experiencia de aprendizaje clara, cercana y pensada para sostenerse en el tiempo."
          />

          <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
            {siteContent.benefits.items.map((benefit) => (
              <article
                key={benefit.text}
                className="glass-card rounded-[1.35rem] px-4 py-4 sm:px-5 sm:py-5"
              >
                <p className="text-base leading-7 text-[var(--color-ink)]">{benefit.text}</p>
              </article>
            ))}
          </div>
        </div>
      </SurfacePanel>
    </section>
  );
}
