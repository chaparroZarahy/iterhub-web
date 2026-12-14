"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui";
import { cn } from "@/lib/cn";
import { BUSINESS_MODELS_CONTENT, SECTION_IDS } from "@/lib/constants";
import type { SectionBaseProps } from "@/types";

export type BusinessModelsProps = SectionBaseProps;

export function BusinessModels({
  id = SECTION_IDS.modelos,
  className,
}: BusinessModelsProps) {
  const [selectedIndex, setSelectedIndex] = useState(1);
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("bg-white py-24 text-brand sm:py-32", className)}
    >
      <Container>
        {/* Asymmetric editorial heading */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              {BUSINESS_MODELS_CONTENT.eyebrow}
            </p>

            <h2 id={headingId} className="mt-4">
              <span className="block font-heading text-[2.65rem] leading-[1.02] font-normal tracking-[-0.012em] text-brand sm:text-[3.45rem] lg:text-[4.1rem]">
                Tres formas de
              </span>
              <span className="mt-0.5 block font-heading text-[2.65rem] leading-[1.04] font-normal italic tracking-[-0.01em] text-accent sm:text-[3.45rem] lg:text-[4.1rem]">
                llegar al cliente.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:justify-self-end lg:pb-1 sm:text-[17px]">
            {BUSINESS_MODELS_CONTENT.description}
          </p>
        </div>

        {/* Full-width hairline editorial rows (no repetitive card grid) */}
        <div
          role="group"
          aria-label="Modelos de negocio"
          className="mt-16 border-t border-brand/15"
        >
          {BUSINESS_MODELS_CONTENT.items.map((item, index) => {
            const isSelected = index === selectedIndex;

            return (
              <div
                key={item.id}
                className={cn(
                  "border-b border-brand/15 transition-colors duration-300",
                  isSelected ? "bg-paper/80" : "hover:bg-paper/40"
                )}
              >
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedIndex(index)}
                  className="group grid w-full cursor-pointer items-center gap-4 px-2 py-8 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:px-4 sm:py-10 md:grid-cols-12 md:gap-6"
                >
                  <div className="flex items-center gap-4 md:col-span-3">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-8 w-[3px] shrink-0 transition-colors duration-200",
                        isSelected
                          ? "bg-accent"
                          : "bg-mist/50 group-hover:bg-brand/40"
                      )}
                    />
                    <span
                      className={cn(
                        "font-sans text-3xl leading-none font-bold tracking-[-0.03em] transition-colors sm:text-4xl lg:text-[2.6rem]",
                        isSelected
                          ? "text-accent"
                          : "text-brand/35 group-hover:text-brand"
                      )}
                    >
                      {item.code}
                    </span>
                  </div>

                  <div className="md:col-span-7">
                    <h3 className="font-sans text-xl font-bold tracking-[-0.02em] text-brand sm:text-[1.35rem]">
                      {item.target}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {item.blurb}
                    </p>
                  </div>

                  <div className="flex items-center justify-between md:col-span-2 md:justify-end">
                    <span
                      className={cn(
                        "font-mono text-[10px] font-bold uppercase tracking-[0.18em] md:mr-2",
                        isSelected ? "text-accent" : "text-muted-foreground/70"
                      )}
                    >
                      {isSelected ? "Ejemplo" : "Explorar"}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className={cn(
                        "h-5 w-5 transition-transform duration-200",
                        isSelected
                          ? "rotate-45 text-accent"
                          : "text-brand/40 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                      )}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isSelected ? (
                    <motion.div
                      key={`${item.id}-detail`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div
                        aria-live="polite"
                        className="grid gap-4 border-t border-brand/10 px-6 pb-8 pt-6 md:grid-cols-12 md:gap-6 md:px-4"
                      >
                        <div className="md:col-span-3 md:pl-7">
                          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                            {BUSINESS_MODELS_CONTENT.exampleLabel}
                          </p>
                          <p className="mt-1.5 font-sans text-base font-semibold text-brand">
                            {item.exampleTitle}
                          </p>
                        </div>

                        <p className="text-sm leading-relaxed text-ink sm:text-base md:col-span-8">
                          {item.exampleSummary}
                        </p>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
