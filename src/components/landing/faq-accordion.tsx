"use client";

import { useState } from "react";

import { siteContent } from "@/content/site-content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/landing/section-heading";
import { SurfacePanel } from "@/components/landing/surface-panel";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="px-6 py-20 lg:px-10">
      <SurfacePanel className="mx-auto max-w-5xl p-8 lg:p-12">
        <SectionHeading
          eyebrow="FAQ"
          title={siteContent.faq.title}
          description="Preguntas frecuentes preparadas como mock editable para acelerar ajustes futuros."
          align="center"
        />

        <div className="mt-10 space-y-4">
          {siteContent.faq.items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-trigger-${index}`;

            return (
              <article
                key={item.question}
                className="glass-card overflow-hidden rounded-[1.5rem]"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                  >
                    <span className="font-medium text-[var(--color-ink)] sm:text-lg">{item.question}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "inline-flex h-9 w-9 items-center justify-center rounded-full bg-[rgba(188,28,39,0.08)] text-[var(--color-red)] transition-transform",
                        isOpen && "rotate-45",
                      )}
                    >
                      +
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-base leading-7 text-[var(--color-muted)]">{item.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </SurfacePanel>
    </section>
  );
}
