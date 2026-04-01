import { siteContent } from "@/content/site-content";
import { SectionHeading } from "@/components/landing/section-heading";
import { SurfacePanel } from "@/components/landing/surface-panel";

export function BenefitsSection() {
  return (
    <section className="px-6 py-20 lg:px-10">
      <SurfacePanel className="mx-auto max-w-7xl p-8 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="Beneficios"
          title={siteContent.benefits.title}
          description="Una lista breve y fácil de mantener, enfocada en lo que realmente importa para la decisión de consulta."
        />

          <div className="grid gap-4 md:grid-cols-2">
            {siteContent.benefits.items.map((benefit) => (
              <article
                key={benefit.text}
                className="glass-card rounded-[1.5rem] px-5 py-5"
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
