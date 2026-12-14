"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Container, Reveal } from "@/components/ui";
import { cn } from "@/lib/cn";
import { BUSINESS_MODELS_CONTENT, SECTION_IDS } from "@/lib/constants";
import { fontHeading } from "@/lib/fonts";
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
      className={cn(
        "bg-surface py-24 text-foreground transition-colors duration-300 sm:py-32",
        className
      )}
    >
      <Container>
        {/* Asymmetric editorial heading */}
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.1em] text-accent">
              <span
                aria-hidden="true"
                className="inline-block h-[1px] w-5 bg-accent"
              />
              <span>{BUSINESS_MODELS_CONTENT.eyebrow}</span>
            </p>

            <h2
              id={headingId}
              className={cn("mt-4 font-heading font-semibold", fontHeading.className)}
            >
              <span className="block font-heading text-[2.1rem] leading-[1.04] font-semibold tracking-[-0.028em] text-foreground sm:text-[2.75rem] lg:text-[3.25rem]">
                Tres formas de
              </span>
              <span className="mt-0.5 block font-heading text-[2.1rem] leading-[1.06] font-semibold tracking-[-0.028em] text-accent sm:text-[2.75rem] lg:text-[3.25rem]">
                llegar al cliente.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-[17px] leading-[1.6] font-normal text-muted-foreground lg:col-span-5 lg:justify-self-end lg:pb-1">
            {BUSINESS_MODELS_CONTENT.description}
          </p>
          </div>
        </Reveal>

        {/* Full-width hairline editorial rows */}
        <Reveal delay={0.1}>
          <div
            role="group"
            aria-label="Modelos de negocio"
            className="mt-16 border-t border-border"
          >
          {BUSINESS_MODELS_CONTENT.items.map((item, index) => {
            const isSelected = index === selectedIndex;

            return (
              <div
                key={item.id}
                className={cn(
                  "border-b border-border transition-colors duration-300",
                  isSelected
                    ? "bg-paper/90 dark:bg-surface-card/75"
                    : "hover:bg-paper/50 dark:hover:bg-surface-card/40"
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
                          : "bg-mist/50 group-hover:bg-foreground/40"
                      )}
                    />
                    <span
                      className={cn(
                        "font-heading text-[25px] leading-none font-semibold tracking-[-0.02em] transition-colors sm:text-[32px]",
                        fontHeading.className,
                        isSelected
                          ? "text-accent"
                          : "text-foreground/40 group-hover:text-foreground"
                      )}
                    >
                      {item.code}
                    </span>
                  </div>

                  <div className="md:col-span-7">
                    <h3
                      className={cn(
                        "font-heading text-[25px] leading-[1.22] font-semibold tracking-[-0.02em] text-foreground",
                        fontHeading.className
                      )}
                    >
                      {item.target}
                    </h3>
                    <p className="mt-1.5 text-[17px] leading-[1.6] font-normal text-muted-foreground">
                      {item.blurb}
                    </p>
                  </div>

                  <div className="flex items-center justify-between md:col-span-2 md:justify-end">
                    <span
                      className={cn(
                        "text-[14px] font-semibold uppercase tracking-[0.08em] md:mr-2",
                        isSelected ? "text-accent" : "text-muted-foreground/80"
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
                          : "text-foreground/40 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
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
                        className="grid gap-4 border-t border-border px-6 pb-8 pt-6 md:grid-cols-12 md:items-center md:gap-6 md:px-4"
                      >
                        <div className="md:col-span-3 md:pl-7">
                          <p className="text-[14px] font-semibold uppercase tracking-[0.08em] text-accent">
                            {BUSINESS_MODELS_CONTENT.exampleLabel}
                          </p>
                          <p
                            className={cn(
                              "mt-1.5 font-heading text-[20px] leading-[1.25] font-semibold tracking-[-0.015em] text-foreground",
                              fontHeading.className
                            )}
                          >
                            {item.exampleTitle}
                          </p>
                        </div>

                        <p className="text-[17px] leading-[1.6] font-normal text-ink md:col-span-8">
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
        </Reveal>
      </Container>
    </section>
  );
}
