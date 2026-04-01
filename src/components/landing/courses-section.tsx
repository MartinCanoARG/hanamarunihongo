import { siteContent } from "@/content/site-content";
import { SectionHeading } from "@/components/landing/section-heading";
import { SurfacePanel } from "@/components/landing/surface-panel";

export function CoursesSection() {
  return (
    <section id="cursos" className="px-6 py-20 lg:px-10">
      <SurfacePanel className="mx-auto max-w-7xl p-8 lg:p-12">
        <SectionHeading
          eyebrow="Programas"
          title={siteContent.courses.title}
          description={siteContent.courses.description}
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {siteContent.courses.items.map((course) => (
            <article
              key={course.title}
              className="glass-card rounded-[1.75rem] p-6 transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(17,17,17,0.06)]"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-2xl text-[var(--color-ink)]">{course.title}</h3>
                <span className="rounded-full bg-[rgba(188,28,39,0.08)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-red)]">
                  Curso
                </span>
              </div>

              <p className="mt-4 text-base leading-7 text-[var(--color-muted)]">{course.description}</p>

              <div className="mt-8 border-t border-black/6 pt-5 text-sm text-[var(--color-ink)]">
                <p>{course.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </SurfacePanel>
    </section>
  );
}
