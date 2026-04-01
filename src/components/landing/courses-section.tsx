import { siteContent } from "@/content/site-content";
import { SectionHeading } from "@/components/landing/section-heading";
import { SurfacePanel } from "@/components/landing/surface-panel";

export function CoursesSection() {
  return (
    <section id="cursos" className="px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
      <SurfacePanel className="mx-auto max-w-7xl p-6 sm:p-8 lg:p-12">
        <SectionHeading
          eyebrow="Programas"
          title={siteContent.courses.title}
          description={siteContent.courses.description}
          align="center"
        />

        <div className="mt-9 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
          {siteContent.courses.items.map((course) => (
            <article
              key={course.title}
              className="glass-card flex h-full flex-col rounded-[1.5rem] p-5 transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(17,17,17,0.06)] sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-xl text-[var(--color-ink)] sm:text-2xl">{course.title}</h3>
                <span className="rounded-full bg-[rgba(188,28,39,0.08)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-red)]">
                  Curso
                </span>
              </div>

              <p className="mt-4 text-[15px] leading-7 text-[var(--color-muted)] sm:text-base">{course.description}</p>

              <div className="mt-6 border-t border-black/6 pt-5 text-sm leading-6 text-[var(--color-ink)] sm:mt-auto">
                <p>{course.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </SurfacePanel>
    </section>
  );
}
