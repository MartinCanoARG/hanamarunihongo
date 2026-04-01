import { siteContent } from "@/content/site-content";
import { SurfacePanel } from "@/components/landing/surface-panel";

export function HeroSection() {
  const { hero } = siteContent;

  return (
    <section id="inicio" className="px-6 pb-8 pt-10 sm:pb-10 sm:pt-14 lg:px-10 lg:pt-16">
      <SurfacePanel className="mx-auto max-w-7xl overflow-hidden p-8 sm:p-10 lg:p-14">
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="animate-enter-up">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.34em] text-[var(--color-red)]">
              {hero.eyebrow}
            </p>
            <h1 className="font-display text-5xl leading-none text-[var(--color-ink)] sm:text-6xl lg:text-7xl">
              {hero.title}
            </h1>
            <p className="mt-4 text-lg font-medium text-[var(--color-red)] sm:text-xl">{hero.subtitle}</p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-muted)] sm:text-lg">
              {hero.description}
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center justify-center rounded-full bg-[var(--color-red)] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--color-red-strong)]"
              >
                {hero.primaryCta.label}
              </a>
              <a
                href={hero.secondaryCta.href}
                className="glass-soft inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold text-[var(--color-ink)] transition hover:border-[var(--color-red)] hover:text-[var(--color-red)]"
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {hero.stats.map((stat, index) => (
              <div
                key={stat.label}
                className="glass-card animate-enter-up rounded-[1.6rem] px-5 py-5"
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <p className="text-xs uppercase tracking-[0.26em] text-[var(--color-muted)]">{stat.label}</p>
                <p className="mt-2 font-display text-2xl text-[var(--color-ink)]">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </SurfacePanel>
    </section>
  );
}
