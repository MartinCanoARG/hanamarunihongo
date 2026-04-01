import { siteContent } from "@/content/site-content";
import { SectionHeading } from "@/components/landing/section-heading";
import { SurfacePanel } from "@/components/landing/surface-panel";

export function TeacherSection() {
  return (
    <section id="profesora" className="px-6 py-20 lg:px-10">
      <SurfacePanel className="mx-auto max-w-7xl p-8 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="glass-soft flex aspect-[4/5] items-end justify-center rounded-[1.75rem] border-dashed p-8">
            <div className="text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[rgba(188,28,39,0.12)] font-display text-3xl text-[var(--color-red)]">
                花
              </div>
              <p className="mt-6 text-sm font-medium text-[var(--color-ink)]">{siteContent.teacher.photoAlt}</p>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Reemplazable por una foto final sin tocar la estructura.
              </p>
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Profesora" title={siteContent.teacher.title} />
            <div className="mt-6">
              <p className="font-display text-3xl text-[var(--color-ink)]">{siteContent.teacher.name}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.24em] text-[var(--color-red)]">
                {siteContent.teacher.role}
              </p>
            </div>

            <div className="mt-6 space-y-5">
              {siteContent.teacher.bio.map((paragraph) => (
                <p key={paragraph} className="text-base leading-8 text-[var(--color-muted)] sm:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {siteContent.teacher.credentials.map((item) => (
                <div key={item} className="glass-soft rounded-[1.5rem] px-5 py-5">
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
