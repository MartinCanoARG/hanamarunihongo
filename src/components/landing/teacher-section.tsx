import { siteContent } from "@/content/site-content";
import { SectionHeading } from "@/components/landing/section-heading";
import { SurfacePanel } from "@/components/landing/surface-panel";

export function TeacherSection() {
  return (
    <section id="profesora" className="px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
      <SurfacePanel className="mx-auto max-w-7xl p-6 sm:p-8 lg:p-12">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="glass-soft flex aspect-[5/4] items-end justify-center rounded-[1.6rem] border-dashed p-6 sm:aspect-[4/5] sm:p-8">
            <div className="text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[rgba(188,28,39,0.12)] font-display text-2xl tracking-[0.18em] text-[var(--color-red)] sm:h-24 sm:w-24 sm:text-3xl">
                HN
              </div>
              <p className="mt-6 text-sm font-medium text-[var(--color-ink)]">{siteContent.teacher.photoAlt}</p>
              <p className="mt-2 text-sm text-[var(--color-muted)]">Una presencia cercana, clara y profesional.</p>
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Profesora" title={siteContent.teacher.title} />
            <div className="mt-6">
              <p className="font-display text-2xl text-[var(--color-ink)] sm:text-3xl">{siteContent.teacher.name}</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.22em] text-[var(--color-red)] sm:text-sm sm:tracking-[0.24em]">
                {siteContent.teacher.role}
              </p>
            </div>

            <div className="mt-5 space-y-4 sm:mt-6 sm:space-y-5">
              {siteContent.teacher.bio.map((paragraph) => (
                <p key={paragraph} className="text-[15px] leading-7 text-[var(--color-muted)] sm:text-base sm:leading-8 lg:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {siteContent.teacher.credentials.map((item) => (
                <div key={item} className="glass-soft rounded-[1.35rem] px-4 py-4 sm:px-5 sm:py-5">
                  <p className="text-sm leading-6 text-[var(--color-ink)]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SurfacePanel>
    </section>
  );
}
