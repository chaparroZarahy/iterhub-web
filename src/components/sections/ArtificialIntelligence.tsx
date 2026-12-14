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
        "border-y border-white/10 bg-navy py-24 text-white sm:py-32",
        className
      )}
    >
      <Container>
        {/* Asymmetric Editorial Header */}
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2.5 text-[12px] font-normal uppercase tracking-[0.2em] text-accent-soft">
                <span
                  aria-hidden="true"
                  className="inline-block h-[1px] w-5 bg-accent"
                />
                <span>{AI_CONTENT.eyebrow}</span>
              </p>

              <h2
                id={headingId}
                className={cn("mt-4 font-heading font-normal", fontHeading.className)}
              >
                <span className="block font-heading text-[2.4rem] leading-[0.99] font-normal tracking-[-0.014em] text-white sm:text-[3.15rem] lg:text-[3.75rem]">
                  De aprender IA
                </span>
                <span className="mt-0.5 block font-heading text-[2.4rem] leading-[1.02] font-normal italic tracking-[-0.01em] text-[#ff621c] sm:text-[3.15rem] lg:text-[3.75rem]">
                  a ponerla en operación.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[16.5px] leading-[1.68] tracking-[0.01em] text-[#c6d6ee] sm:text-[18px]">
                {AI_CONTENT.description}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Architectural 2-Pane Editorial Workbench */}
        <Reveal delay={0.1}>
          <div className="mt-14 overflow-hidden border border-mist/20 bg-white shadow-[0_28px_70px_-34px_rgba(4,13,36,0.75)]">
            {/* Minimal architectural window chrome */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 bg-night px-6 py-4 text-white">
              <div className="flex items-center gap-3">
                <span className="text-[13px] font-normal uppercase tracking-[0.2em]">
                  UBUNTEC <span className="italic text-accent-soft">IA</span>
                </span>
                <span className="hidden h-3 w-[1px] bg-white/20 sm:inline-block" />
                <span className="hidden text-[11.5px] uppercase tracking-[0.18em] text-mist-soft sm:inline">
                  Líneas de trabajo · 01 — 06
                </span>
              </div>

              <span className="text-[12px] uppercase tracking-[0.18em] tabular-nums text-white/65">
                {String(selectedIndex + 1).padStart(2, "0")} / 06
              </span>
            </div>

            <div className="grid lg:grid-cols-12">
              {/* Left vertical dark index rail */}
              <div
                role="group"
                aria-label="Líneas de inteligencia artificial"
                className="divide-y divide-white/10 border-b border-white/12 bg-[#09193c] lg:col-span-5 lg:border-b-0 lg:border-r"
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
                          ? "bg-white/[0.08] text-white"
                          : "text-white/75 hover:bg-white/[0.04] hover:text-white"
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-y-0 left-0 w-[3px] transition-colors",
                          isSelected
                            ? "bg-accent"
                            : "bg-transparent group-hover:bg-white/30"
                        )}
                      />

                      <span
                        className={cn(
                          "mt-1 text-[12px] tracking-[0.14em] tabular-nums",
                          isSelected ? "text-accent-soft" : "text-mist/70"
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="min-w-0 flex-1">
                        <strong className="block text-[17px] leading-snug font-normal tracking-[0.005em] sm:text-[18px]">
                          {line.title}
                        </strong>
                        <small className="mt-1 block text-[13.5px] leading-[1.55] tracking-[0.01em] text-[#b5c7e3]">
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
                className="flex flex-col justify-between bg-white p-7 text-brand sm:p-10 lg:col-span-7 lg:p-12"
              >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLine.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-[12px] font-normal uppercase tracking-[0.2em] text-accent">
                    {activeLine.categoryLabel}
                  </p>

                  <h3
                    className={cn(
                      "mt-3 font-heading text-[1.95rem] leading-[1.12] font-normal tracking-[-0.01em] text-brand sm:text-[2.25rem]",
                      fontHeading.className
                    )}
                  >
                    {activeLine.detailTitle}
                  </h3>

                  <p className="mt-4 max-w-xl text-[16.5px] leading-[1.68] tracking-[0.01em] text-muted-foreground">
                    {activeLine.detailDescription}
                  </p>

                  <ol className="mt-9 divide-y divide-brand/10 border-t border-brand/12">
                    {activeLine.bullets.map((bullet, bulletIdx) => (
                      <li
                        key={bullet}
                        className="flex items-baseline gap-4 py-4 text-[15.5px] leading-[1.55] font-normal tracking-[0.01em] text-ink sm:text-[16.5px]"
                      >
                        <span className="text-[12px] tracking-[0.14em] tabular-nums text-accent">
                          0{bulletIdx + 1}
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ol>
                </motion.div>
              </AnimatePresence>

              {/* Horizontal roadmap integrated cleanly at foot of stage */}
              <div className="mt-10 border-t border-brand/12 pt-6">
                <p className="text-[11.5px] font-normal uppercase tracking-[0.2em] text-muted-foreground">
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
                      <span className="text-[12.5px] font-normal uppercase tracking-[0.12em] text-brand">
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
