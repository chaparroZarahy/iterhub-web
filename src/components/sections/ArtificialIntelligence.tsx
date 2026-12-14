"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Fragment, useState } from "react";
import { Container } from "@/components/ui";
import { cn } from "@/lib/cn";
import { AI_CONTENT, SECTION_IDS } from "@/lib/constants";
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
        "border-y border-brand/10 bg-paper py-24 text-brand sm:py-32",
        className
      )}
    >
      <Container>
        {/* Asymmetric Editorial Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
              {AI_CONTENT.eyebrow}
            </p>

            <h2 id={headingId} className="mt-4">
              <span className="block font-heading text-[2.65rem] leading-[1.02] font-normal tracking-[-0.012em] text-brand sm:text-[3.45rem] lg:text-[4.1rem]">
                De aprender IA
              </span>
              <span className="mt-0.5 block font-heading text-[2.65rem] leading-[1.04] font-normal italic tracking-[-0.01em] text-accent sm:text-[3.45rem] lg:text-[4.1rem]">
                a ponerla en operación.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-muted-foreground sm:text-[17px]">
              {AI_CONTENT.description}
            </p>
          </div>
        </div>

        {/* Architectural 2-Pane Editorial Workbench (inspired by Iterhub's clean conceptual frame) */}
        <div className="mt-14 overflow-hidden border border-brand/15 bg-white shadow-[0_24px_60px_-34px_rgba(0,32,96,0.22)]">
          {/* Minimal architectural window chrome */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-mist/20 bg-navy px-6 py-4 text-white">
            <div className="flex items-center gap-3">
              <span className="font-sans text-xs font-bold uppercase tracking-[0.16em]">
                UBUNTEC <span className="text-accent-soft">IA</span>
              </span>
              <span className="hidden h-3 w-[1px] bg-white/20 sm:inline-block" />
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-mist-soft sm:inline">
                Líneas de trabajo · 01 — 06
              </span>
            </div>

            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
              {String(selectedIndex + 1).padStart(2, "0")} / 06
            </span>
          </div>

          <div className="grid lg:grid-cols-12">
            {/* Left vertical index rail */}
            <div
              role="group"
              aria-label="Líneas de inteligencia artificial"
              className="divide-y divide-brand/10 border-b border-brand/12 bg-paper/60 lg:col-span-5 lg:border-b-0 lg:border-r"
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
                        ? "bg-white text-brand"
                        : "text-brand/75 hover:bg-white/70 hover:text-brand"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-y-0 left-0 w-[3px] transition-colors",
                        isSelected
                          ? "bg-accent"
                          : "bg-transparent group-hover:bg-mist"
                      )}
                    />

                    <span
                      className={cn(
                        "mt-0.5 font-mono text-[11px] font-bold",
                        isSelected ? "text-accent" : "text-muted-foreground/70"
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="min-w-0 flex-1">
                      <strong className="block font-sans text-sm font-bold tracking-[-0.01em] sm:text-[15px]">
                        {line.title}
                      </strong>
                      <small className="mt-1 block text-xs leading-relaxed text-muted-foreground">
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
              className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:p-12"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLine.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                    {activeLine.categoryLabel}
                  </p>

                  <h3 className="mt-3 font-sans text-2xl leading-[1.18] font-bold tracking-[-0.02em] text-brand sm:text-[1.75rem]">
                    {activeLine.detailTitle}
                  </h3>

                  <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                    {activeLine.detailDescription}
                  </p>

                  <ol className="mt-9 divide-y divide-brand/10 border-t border-brand/12">
                    {activeLine.bullets.map((bullet, bulletIdx) => (
                      <li
                        key={bullet}
                        className="flex items-baseline gap-4 py-4 text-sm font-medium text-ink sm:text-[15px]"
                      >
                        <span className="font-mono text-[11px] font-bold text-accent">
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
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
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
                      <span className="text-xs font-bold uppercase tracking-[0.08em] text-brand">
                        {step}
                      </span>
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
