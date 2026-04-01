type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "";
  const titleColor = tone === "light" ? "text-white" : "text-[var(--color-ink)]";
  const descriptionColor = tone === "light" ? "text-white/72" : "text-[var(--color-muted)]";
  const eyebrowColor = tone === "light" ? "text-white/70" : "text-[var(--color-red)]";

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow ? (
        <p className={`mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] sm:text-xs sm:tracking-[0.32em] ${eyebrowColor}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`font-display text-2xl leading-tight sm:text-3xl lg:text-4xl ${titleColor}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-3 text-[15px] leading-7 sm:mt-4 sm:text-base sm:leading-8 lg:text-lg ${descriptionColor}`}>{description}</p>
      ) : null}
    </div>
  );
}
