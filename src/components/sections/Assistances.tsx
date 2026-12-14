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
      className={cn("bg-white py-24 text-brand sm:py-32", className)}
    >
      <Container>
        {/* Asymmetric Split */}
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="inline-flex items-center gap-2.5 text-[12px] font-normal uppercase tracking-[0.2em] text-accent">
              <span
                aria-hidden="true"
                className="inline-block h-[1px] w-5 bg-accent"
              />
              <span>{ASSISTANCES_CONTENT.eyebrow}</span>
            </p>

            <h2
              id={headingId}
              className={cn("mt-4 font-heading font-normal", fontHeading.className)}
            >
              <span className="block font-heading text-[2.4rem] leading-[0.99] font-normal tracking-[-0.014em] text-brand sm:text-[3.1rem] lg:text-[3.6rem]">
                Un agente
              </span>
              <span className="mt-0.5 block font-heading text-[2.4rem] leading-[1.02] font-normal italic tracking-[-0.01em] text-accent sm:text-[3.1rem] lg:text-[3.6rem]">
                para cada servicio.
              </span>
            </h2>

            <p className="mt-6 text-[16.5px] leading-[1.68] tracking-[0.01em] text-muted-foreground sm:text-[17.5px]">
              {ASSISTANCES_CONTENT.description}
            </p>

            {/* Hairline typographic scenario selectors */}
            <div
              role="group"
              aria-label="Escenarios de asistencia"
              className="mt-10 border-t border-brand/15"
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
                      "group relative flex w-full cursor-pointer items-start gap-4 border-b border-brand/15 py-5 pl-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",
                      isSelected
                        ? "bg-paper/80 text-brand"
                        : "text-brand/75 hover:bg-paper/40 hover:text-brand"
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
                        isSelected ? "text-accent" : "text-brand/50"
                      )}
                    >
                      <ScenarioIcon iconKey={scenario.iconKey} />
                    </span>
                    <span>
                      <strong className="block text-[17.5px] leading-snug font-normal tracking-[0.005em]">
                        {scenario.title}
                      </strong>
                      <small className="mt-1 block text-[14px] leading-[1.58] tracking-[0.01em] text-muted-foreground">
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
            <div className="mb-3 flex items-center justify-between text-[11.5px] font-normal uppercase tracking-[0.18em] text-muted-foreground">
              <span>Vista conceptual / Asistencias IA</span>
              <span className="text-accent">{ASSISTANCES_CONTENT.demoBadge}</span>
            </div>

            <div className="flex min-h-[440px] flex-col overflow-hidden border border-brand/15 bg-paper shadow-[0_24px_60px_-34px_rgba(0,32,96,0.22)]">
              <div className="flex items-center justify-between gap-4 border-b border-mist/20 bg-navy px-6 py-4 text-white">
                <div>
                  <strong className="block text-[15px] font-normal uppercase tracking-[0.14em]">
                    {activeScenario.chatTitle}
                  </strong>
                  <span className="mt-0.5 block text-[13px] tracking-[0.015em] text-mist-soft">
                    {activeScenario.chatFoot}
                  </span>
                </div>

                <span className="inline-flex items-center gap-2 text-[11.5px] uppercase tracking-[0.18em] text-white/80">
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
                        "max-w-[88%] border px-5 py-3.5 text-[15.5px] leading-[1.62] tracking-[0.01em]",
                        isPerson
                          ? "self-end border-brand/15 bg-brand text-white"
                          : "self-start border-brand/12 bg-white text-ink"
                      )}
                    >
                      <span
                        className={cn(
                          "mb-1.5 block text-[11px] font-normal uppercase tracking-[0.18em]",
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

              <div className="flex items-center justify-between gap-4 border-t border-brand/12 bg-white px-6 py-4">
                <span className="text-[13.5px] leading-snug tracking-[0.01em] text-muted-foreground">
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
