"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Fragment, useState } from "react";
import { Container, Reveal } from "@/components/ui";
import { cn } from "@/lib/cn";
import { AI_CONTENT, SECTION_IDS } from "@/lib/constants";
import { fontHeading } from "@/lib/fonts";
import type { SectionBaseProps } from "@/types";

export type ArtificialIntelligenceProps = SectionBaseProps;

export function ArtificialIntelligence({
  id = SECTION_IDS.ia,
  className,
}: ArtificialIntelligenceProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const headingId = `${id}-heading`;
  const activeLine = AI_CONTENT.lines[selectedIndex];

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        "border-y border-border bg-paper-alt py-24 text-foreground transition-colors duration-300 dark:bg-night sm:py-32",
        className
      )}
    >
      <Container>
        {/* Asymmetric Editorial Header */}
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.1em] text-accent">
                <span
                  aria-hidden="true"
                  className="inline-block h-[1px] w-5 bg-accent"
                />
                <span>{AI_CONTENT.eyebrow}</span>
              </p>

              <h2
                id={headingId}
                className={cn("mt-4 font-heading font-semibold", fontHeading.className)}
              >
                <span className="block font-heading text-[2.1rem] leading-[1.04] font-semibold tracking-[-0.028em] text-foreground sm:text-[2.75rem] lg:text-[3.25rem]">
                  De aprender IA
                </span>
                <span className="mt-0.5 block font-heading text-[2.1rem] leading-[1.06] font-semibold tracking-[-0.028em] text-accent sm:text-[2.75rem] lg:text-[3.25rem]">
                  a ponerla en operación.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[17px] leading-[1.6] font-normal text-muted-foreground">
                {AI_CONTENT.description}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Architectural 2-Pane Editorial Workbench */}
        <Reveal delay={0.1}>
          <div className="mt-14 overflow-hidden border border-border bg-surface-card shadow-[0_24px_60px_-34px_rgba(0,32,96,0.22)] transition-colors duration-300 dark:shadow-[0_28px_70px_-34px_rgba(0,0,0,0.65)]">
            {/* Minimal architectural window chrome */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 bg-navy px-6 py-4 text-white dark:bg-[#06122f]">
              <div className="flex items-center gap-3">
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em]">
                  UBUNTEC <span className="text-accent">IA</span>
                </span>
                <span className="hidden h-3 w-[1px] bg-white/20 sm:inline-block" />
                <span className="hidden text-[11.5px] font-medium uppercase tracking-[0.14em] text-mist-soft sm:inline">
                  Líneas de trabajo · 01 — 06
                </span>
              </div>

              <span className="text-[11.5px] font-semibold uppercase tracking-[0.14em] tabular-nums text-white/65">
                {String(selectedIndex + 1).padStart(2, "0")} / 06
              </span>
            </div>

            <div className="grid lg:grid-cols-12">
              {/* Left vertical index rail */}
              <div
                role="group"
                aria-label="Líneas de inteligencia artificial"
                className="divide-y divide-border border-b border-border bg-paper lg:col-span-5 lg:border-b-0 lg:border-r"
              >
                {AI_CONTENT.lines.map((line, index) => {
                  const isSelected = index === selectedIndex;
                  return (
                    <button
                      key={line.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedIndex(index)}
                      className={cn(
                        "group relative flex w-full cursor-pointer items-start gap-4 px-6 py-5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",
                        isSelected
                          ? "bg-surface-card text-foreground"
                          : "text-foreground/75 hover:bg-surface-card/70 hover:text-foreground"
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-y-0 left-0 w-[3px] transition-colors",
                          isSelected
                            ? "bg-accent"
                            : "bg-transparent group-hover:bg-mist/70"
                        )}
                      />

                      <span
                        className={cn(
                          "mt-0.5 text-[13px] font-normal tracking-[0.06em] tabular-nums",
                          isSelected ? "text-accent" : "text-muted-foreground/75"
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="min-w-0 flex-1">
                        <strong className="block text-[16px] leading-snug font-semibold tracking-[-0.015em]">
                          {line.title}
                        </strong>
                        <small className="mt-1 block text-[14px] leading-[1.6] font-normal text-muted-foreground">
                          {line.shortDescription}
                        </small>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right spacious detail stage */}
              <div
                aria-live="polite"
                className="flex flex-col justify-between bg-surface-card p-7 text-foreground transition-colors duration-300 sm:p-10 lg:col-span-7 lg:p-12"
              >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLine.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-[14px] font-semibold uppercase tracking-[0.08em] text-accent">
                    {activeLine.categoryLabel}
                  </p>

                  <h3
                    className={cn(
                      "mt-3 font-heading text-[25px] leading-[1.22] font-semibold tracking-[-0.02em] text-foreground",
                      fontHeading.className
                    )}
                  >
                    {activeLine.detailTitle}
                  </h3>

                  <p className="mt-4 max-w-xl text-[17px] leading-[1.6] font-normal text-muted-foreground">
                    {activeLine.detailDescription}
                  </p>

                  <ol className="mt-9 divide-y divide-border border-t border-border">
                    {activeLine.bullets.map((bullet, bulletIdx) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-4 py-4 text-[17px] leading-[1.6] font-normal text-ink"
                      >
                        <span className="text-[13px] font-normal tracking-[0.06em] tabular-nums text-muted-foreground/75">
                          0{bulletIdx + 1}
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ol>
                </motion.div>
              </AnimatePresence>

              {/* Horizontal roadmap integrated cleanly at foot of stage */}
              <div className="mt-10 border-t border-border pt-6">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Ruta de implementación
                </p>
                <div
                  aria-label="Ruta de implementación"
                  className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-2"
                >
                  {AI_CONTENT.roadmap.map((step, index) => (
                    <Fragment key={step}>
                      {index > 0 ? (
                        <ArrowRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-accent"
                        />
                      ) : null}
                      <span className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-foreground">
                        {step}
                      </span>
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
