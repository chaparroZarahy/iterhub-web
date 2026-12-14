"use client";

import { motion } from "framer-motion";
import { BookOpen, RefreshCw, RotateCcw, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Button, Container, Reveal } from "@/components/ui";
import { cn } from "@/lib/cn";
import { ASSISTANCES_CONTENT, SECTION_IDS } from "@/lib/constants";
import { fontHeading } from "@/lib/fonts";
import type { AssistanceScenario, SectionBaseProps } from "@/types";

export type AssistancesProps = SectionBaseProps;

function ScenarioIcon({ iconKey }: { iconKey: AssistanceScenario["iconKey"] }) {
  switch (iconKey) {
    case "shopping":
      return <ShoppingBag className="h-4 w-4" aria-hidden="true" />;
    case "service":
      return <RefreshCw className="h-4 w-4" aria-hidden="true" />;
    case "support":
      return <BookOpen className="h-4 w-4" aria-hidden="true" />;
  }
}

export function Assistances({
  id = SECTION_IDS.asistencias,
  className,
}: AssistancesProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [replayCount, setReplayCount] = useState(0);
  const headingId = `${id}-heading`;
  const activeScenario = ASSISTANCES_CONTENT.scenarios[selectedIndex];

  function handleSelectScenario(index: number) {
    setSelectedIndex(index);
    setReplayCount((prev) => prev + 1);
  }

  function handleReplay() {
    setReplayCount((prev) => prev + 1);
  }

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
        {/* Asymmetric Split */}
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="inline-flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.1em] text-accent">
              <span
                aria-hidden="true"
                className="inline-block h-[1px] w-5 bg-accent"
              />
              <span>{ASSISTANCES_CONTENT.eyebrow}</span>
            </p>

            <h2
              id={headingId}
              className={cn("mt-4 font-heading font-semibold", fontHeading.className)}
            >
              <span className="block font-heading text-[2.1rem] leading-[1.04] font-semibold tracking-[-0.028em] text-foreground sm:text-[2.7rem] lg:text-[3.15rem]">
                Un agente
              </span>
              <span className="mt-0.5 block font-heading text-[2.1rem] leading-[1.06] font-semibold tracking-[-0.028em] text-accent sm:text-[2.7rem] lg:text-[3.15rem]">
                para cada servicio.
              </span>
            </h2>

            <p className="mt-6 text-[17px] leading-[1.6] font-normal text-muted-foreground">
              {ASSISTANCES_CONTENT.description}
            </p>

            {/* Hairline typographic scenario selectors */}
            <div
              role="group"
              aria-label="Escenarios de asistencia"
              className="mt-10 border-t border-border"
            >
              {ASSISTANCES_CONTENT.scenarios.map((scenario, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectScenario(index)}
                    className={cn(
                      "group relative flex w-full cursor-pointer items-start gap-4 border-b border-border py-5 pl-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",
                      isSelected
                        ? "bg-paper/90 text-foreground dark:bg-surface-card/75"
                        : "text-foreground/75 hover:bg-paper/50 hover:text-foreground dark:hover:bg-surface-card/40"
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
                        "mt-0.5 transition-colors",
                        isSelected ? "text-accent" : "text-foreground/50"
                      )}
                    >
                      <ScenarioIcon iconKey={scenario.iconKey} />
                    </span>
                    <span>
                      <strong className="block text-[16px] leading-snug font-semibold tracking-[-0.015em]">
                        {scenario.title}
                      </strong>
                      <small className="mt-1 block text-[14px] leading-[1.6] font-normal text-muted-foreground">
                        {scenario.subtitle}
                      </small>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Minimal Architectural Conversation Preview */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="mb-3 flex items-center justify-between text-[13px] font-semibold uppercase tracking-[0.09em] text-muted-foreground">
              <span>Vista conceptual / Asistencias IA</span>
              <span className="text-[14px] text-accent">{ASSISTANCES_CONTENT.demoBadge}</span>
            </div>

            <div className="flex min-h-[440px] flex-col overflow-hidden border border-border bg-paper shadow-[0_24px_60px_-34px_rgba(0,32,96,0.22)] transition-colors duration-300 dark:shadow-[0_28px_70px_-34px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between gap-4 border-b border-white/12 bg-navy px-6 py-4 text-white dark:bg-[#06122f]">
                <div>
                  <strong className="block text-[13.5px] font-semibold uppercase tracking-[0.1em]">
                    {activeScenario.chatTitle}
                  </strong>
                  <span className="mt-0.5 block text-[12.5px] font-normal text-mist-soft">
                    {activeScenario.chatFoot}
                  </span>
                </div>

                <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white/80">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-accent"
                  />
                  <span>Simulación</span>
                </span>
              </div>

              <div
                aria-live="polite"
                className="flex flex-1 flex-col justify-center gap-4 p-6 sm:p-8"
              >
                {activeScenario.messages.map((msg, msgIndex) => {
                  const isPerson = msg.side === "person";
                  return (
                    <motion.div
                      key={`${activeScenario.id}-${replayCount}-${msgIndex}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.34,
                        delay: msgIndex * 0.14,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={cn(
                        "max-w-[88%] border px-5 py-3.5 text-[14.5px] leading-[1.64] font-normal",
                        isPerson
                          ? "self-end border-brand/20 bg-brand text-white dark:border-white/15"
                          : "self-start border-border bg-surface-card text-ink"
                      )}
                    >
                      <span
                        className={cn(
                          "mb-1.5 block text-[11.5px] font-bold uppercase tracking-[0.11em]",
                          isPerson ? "text-mist-soft" : "text-accent"
                        )}
                      >
                        {isPerson ? "Cliente" : "Agente Ubuntec"}
                      </span>
                      <p>{msg.content}</p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-border bg-surface-card px-6 py-4 transition-colors duration-300">
                <span className="text-[12.5px] leading-snug font-normal text-muted-foreground">
                  Respuestas guiadas por reglas y conocimiento del aliado.
                </span>

                <Button
                  type="button"
                  variant="outlineLight"
                  size="sm"
                  onClick={handleReplay}
                  leftIcon={
                    <RotateCcw
                      strokeWidth={1.85}
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-rotate-45"
                    />
                  }
                >
                  {ASSISTANCES_CONTENT.replayLabel}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
