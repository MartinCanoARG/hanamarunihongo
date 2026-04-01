"use client";

import { useState } from "react";

import { siteContent } from "@/content/site-content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/landing/section-heading";
import { SurfacePanel } from "@/components/landing/surface-panel";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
      <SurfacePanel className="mx-auto max-w-5xl p-6 sm:p-8 lg:p-12">
        <SectionHeading
          eyebrow="FAQ"
          title={siteContent.faq.title}
          description="Respuestas claras para resolver las dudas mas comunes antes de comenzar."
          align="center"
        />

        <div className="mt-8 space-y-3 sm:mt-10 sm:space-y-4">
          {siteContent.faq.items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-trigger-${index}`;

            return (
              <article
                key={item.question}
                className="glass-card overflow-hidden rounded-[1.4rem]"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:gap-6 sm:px-6 sm:py-5"
                  >
                    <span className="pr-1 text-base font-medium leading-7 text-[var(--color-ink)] sm:text-lg">{item.question}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[rgba(188,28,39,0.08)] text-[var(--color-red)] transition-transform duration-200",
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
                    <p className="px-5 pb-5 text-[15px] leading-7 text-[var(--color-muted)] sm:px-6 sm:pb-6 sm:text-base">{item.answer}</p>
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
