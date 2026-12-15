"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Headphones, Ticket } from "lucide-react";
import { useState } from "react";
import { Container, Reveal } from "@/components/ui";
import { cn } from "@/lib/cn";
import { MARKETPLACE_CONTENT, SECTION_IDS } from "@/lib/constants";
import { fontHeading } from "@/lib/fonts";
import type { SectionBaseProps } from "@/types";

export type MarketplaceProps = SectionBaseProps;

function CategoryIcon({
  id,
}: {
  id: "tecnologia" | "experiencias" | "formacion";
}) {
  switch (id) {
    case "tecnologia":
      return <Headphones className="h-5 w-5" aria-hidden="true" />;
    case "experiencias":
      return <Ticket className="h-5 w-5" aria-hidden="true" />;
    case "formacion":
      return <BookOpen className="h-5 w-5" aria-hidden="true" />;
  }
}

export function Marketplace({
  id = SECTION_IDS.marketplace,
  className,
}: MarketplaceProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const headingId = `${id}-heading`;
  const activeStage = MARKETPLACE_CONTENT.stages[selectedIndex];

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
        {/* Flipped Asymmetric Split: Editorial Copy & Stages first in DOM for H2 -> H3 outline, visually ordered left/right */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="order-1 lg:order-2 lg:col-span-5">
            <p className="inline-flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.1em] text-accent">
              <span
                aria-hidden="true"
                className="inline-block h-[1px] w-5 bg-accent"
              />
              <span>{MARKETPLACE_CONTENT.eyebrow}</span>
            </p>

            <h2
              id={headingId}
              className={cn("mt-4 font-heading font-semibold", fontHeading.className)}
            >
              <span className="block font-heading text-[2.1rem] leading-[1.04] font-semibold tracking-[-0.028em] text-foreground sm:text-[2.7rem] lg:text-[3.15rem]">
                Un canal de venta
              </span>
              <span className="mt-0.5 block font-heading text-[2.1rem] leading-[1.06] font-semibold tracking-[-0.028em] text-accent sm:text-[2.7rem] lg:text-[3.15rem]">
                para el aliado y sus comercios.
              </span>
            </h2>

            <p className="mt-6 text-[17px] leading-[1.6] font-normal text-muted-foreground">
              {MARKETPLACE_CONTENT.description}
            </p>

            {/* Clean hairline stage selector */}
            <div
              role="group"
              aria-label="Etapas del marketplace"
              className="mt-9 border-t border-border"
            >
              {MARKETPLACE_CONTENT.stages.map((stage, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedIndex(index)}
                    className={cn(
                      "group relative flex w-full cursor-pointer items-center justify-between gap-4 border-b border-border py-4 pl-4 pr-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",
                      isSelected
                        ? "bg-surface-card text-foreground"
                        : "text-foreground/75 hover:bg-surface-card/60 hover:text-foreground"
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
                    <span className="flex items-center gap-3.5">
                      <span
                        className={cn(
                          "text-[13px] font-normal tracking-[0.06em] tabular-nums",
                          isSelected ? "text-accent" : "text-muted-foreground/75"
                        )}
                      >
                        {stage.stepNumber}
                      </span>
                      <span className="text-[16px] font-semibold tracking-[-0.015em]">
                        {stage.label}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-1.5 w-1.5 rounded-full transition-colors",
                        isSelected ? "bg-accent" : "bg-transparent"
                      )}
                    />
                  </button>
                );
              })}
            </div>

            <p className="mt-6 border-l-2 border-mist pl-4 text-[13px] leading-[1.62] font-normal text-muted-foreground sm:text-[13.5px]">
              <strong className="font-semibold text-foreground">
                {MARKETPLACE_CONTENT.modalitiesTitle}
              </strong>{" "}
              {MARKETPLACE_CONTENT.modalitiesNote}
            </p>
          </Reveal>

          <Reveal delay={0.12} className="order-2 lg:order-1 lg:col-span-7">
            <div className="mb-3 flex items-center justify-between text-[12px] font-bold uppercase tracking-[0.11em] text-muted-foreground">
              <span>Vista conceptual / {MARKETPLACE_CONTENT.storeHeaderTitle}</span>
              <span className="text-foreground">{MARKETPLACE_CONTENT.bannerEyebrow}</span>
            </div>

            <div className="overflow-hidden border border-border bg-surface-card shadow-[0_24px_60px_-34px_rgba(0,32,96,0.22)] transition-colors duration-300 dark:shadow-[0_28px_70px_-34px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-4">
                <span className="text-[13px] font-semibold uppercase tracking-[0.1em] text-foreground">
                  {MARKETPLACE_CONTENT.storeHeaderTitle}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  {MARKETPLACE_CONTENT.storeHeaderBadge}
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div
                  aria-live="polite"
                  className="relative min-h-[210px] overflow-hidden bg-brand p-7 text-white sm:p-9"
                >
                  {/* Crisp architectural geometric accent */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full border border-mist/30"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 rounded-full border-[10px] border-accent/70"
                  />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStage.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="relative z-10 max-w-[82%]"
                    >
                      <p className="text-[14px] font-semibold uppercase tracking-[0.08em] text-accent-soft">
                        Etapa {activeStage.stepNumber} · {activeStage.label}
                      </p>
                      <h3
                        className={cn(
                          "mt-3 font-heading text-[25px] leading-[1.22] font-semibold tracking-[-0.02em]",
                          fontHeading.className
                        )}
                      >
                        {activeStage.bannerTitle}
                      </h3>
                      <p className="mt-3 text-[17px] leading-[1.6] font-normal text-[#dce6f7]">
                        {activeStage.bannerDescription}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Hairline-divided illustrative categories */}
                <div
                  aria-label="Categorías ilustrativas de la tienda"
                  className="mt-5 grid grid-cols-3 divide-x divide-border border border-border bg-paper/70"
                >
                  {MARKETPLACE_CONTENT.categories.map((category, idx) => (
                    <div
                      key={category.id}
                      className="flex flex-col gap-3 p-4 sm:p-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-normal tracking-[0.06em] tabular-nums text-muted-foreground/75">
                          0{idx + 1}
                        </span>
                        <span
                          className={cn(
                            idx === 1 ? "text-accent" : "text-foreground"
                          )}
                        >
                          <CategoryIcon id={category.id} />
                        </span>
                      </div>
                      <p className="text-[13.5px] font-semibold tracking-[-0.01em] text-foreground sm:text-[14px]">
                        {category.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
