import { siteContent } from "@/content/site-content";
import { SurfacePanel } from "@/components/landing/surface-panel";

export function HeroSection() {
  const { hero } = siteContent;

  return (
    <section id="inicio" className="px-4 pb-6 pt-4 sm:px-6 sm:pb-8 sm:pt-6 lg:px-10 lg:pt-8">
      <SurfacePanel className="mx-auto max-w-7xl overflow-hidden p-6 sm:p-8 lg:p-14">
        <div className="grid items-end gap-8 sm:gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="animate-enter-up">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--color-red)] sm:mb-5 sm:text-xs sm:tracking-[0.34em]">
              {hero.eyebrow}
            </p>
            <p
              lang="ja"
              className="mb-3 font-display text-sm tracking-[0.24em] text-[var(--color-red)]/80 sm:mb-4 sm:text-base"
            >
              {hero.accentJa}
            </p>
            <h1 className="font-display text-[clamp(2.9rem,12vw,4.75rem)] leading-[0.94] text-[var(--color-ink)] lg:text-7xl">
              {hero.title}
            </h1>
            <p className="mt-3 text-base font-medium text-[var(--color-red)] sm:mt-4 sm:text-lg lg:text-xl">{hero.subtitle}</p>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-[var(--color-muted)] sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
              {hero.description}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:gap-4">
              <a
                href={hero.primaryCta.href}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-red)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--color-red-strong)] sm:w-auto sm:px-7"
              >
                {hero.primaryCta.label}
              </a>
              <a
                href={hero.secondaryCta.href}
                className="glass-soft inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold text-[var(--color-ink)] transition hover:border-[var(--color-red)] hover:text-[var(--color-red)] sm:w-auto sm:px-7"
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 lg:gap-4">
            {hero.stats.map((stat, index) => (
              <div
                key={stat.label}
                className="glass-card animate-enter-up rounded-[1.4rem] px-4 py-4 sm:px-5 sm:py-5"
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)] sm:text-xs sm:tracking-[0.26em]">{stat.label}</p>
                <p className="mt-2 font-display text-xl text-[var(--color-ink)] sm:text-2xl">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </SurfacePanel>
    </section>
  );
}
