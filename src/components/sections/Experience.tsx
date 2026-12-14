"use client";

import { Play } from "lucide-react";
import { Button, Container, Reveal } from "@/components/ui";
import { cn } from "@/lib/cn";
import {
  CIRCUIT_DEMO_EVENT,
  EXPERIENCE_CONTENT,
  SECTION_IDS,
} from "@/lib/constants";
import { fontHeading } from "@/lib/fonts";
import type { SectionBaseProps } from "@/types";

export type ExperienceProps = SectionBaseProps;

export function Experience({
  id = SECTION_IDS.experiencia,
  className,
}: ExperienceProps) {
  const headingId = `${id}-heading`;

  function handleReplayPurchase() {
    window.dispatchEvent(new CustomEvent(CIRCUIT_DEMO_EVENT));
  }

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("bg-white py-24 text-brand sm:py-32", className)}
    >
      <Container>
        {/* Editorial Manifesto Header */}
        <Reveal>
          <div className="max-w-4xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            {EXPERIENCE_CONTENT.eyebrow}
          </p>

          <h2
            id={headingId}
            className={cn("mt-4 font-heading font-normal", fontHeading.className)}
          >
            <span className="block font-heading text-[2.3rem] leading-[1.0] font-normal tracking-[-0.012em] text-brand sm:text-[3.15rem] lg:text-[3.7rem]">
              Del taller a
            </span>
            <span className="mt-0.5 block font-heading text-[2.3rem] leading-[1.02] font-normal italic tracking-[-0.01em] text-accent sm:text-[3.15rem] lg:text-[3.7rem]">
              la tienda digital.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {EXPERIENCE_CONTENT.description}
          </p>
          </div>
        </Reveal>

        {/* Hairline Horizontal Case Index */}
        <Reveal delay={0.08}>
          <div className="mt-16 border-t border-brand/15">
          {EXPERIENCE_CONTENT.cases.map((item, index) => (
            <article
              key={item.id}
              className="grid gap-4 border-b border-brand/15 py-8 transition-colors hover:bg-paper/60 sm:py-10 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <div className="flex items-center gap-3 md:col-span-3">
                <span className="font-mono text-[11px] font-bold text-mist">
                  0{index + 1}
                </span>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                  {item.category}
                </p>
              </div>

              <h3
                className={cn(
                  "font-heading text-2xl leading-snug font-normal tracking-[-0.01em] text-brand sm:text-[1.55rem] md:col-span-4",
                  fontHeading.className
                )}
              >
                {item.title}
              </h3>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base md:col-span-5">
                {item.description}
              </p>
            </article>
          ))}
          </div>
        </Reveal>

        {/* Clean Editorial Closing Callout */}
        <Reveal delay={0.14}>
          <div className="mt-16 grid items-center gap-8 border-l-[3px] border-accent pl-6 sm:pl-8 lg:grid-cols-12">
          <p
            className={cn(
              "font-heading text-2xl leading-snug font-normal italic text-brand sm:text-[1.85rem] lg:col-span-8",
              fontHeading.className
            )}
          >
            “{EXPERIENCE_CONTENT.closingText}”
          </p>

          <div className="lg:col-span-4 lg:justify-self-end">
            <Button
              href={`#${SECTION_IDS.circuito}`}
              variant="primary"
              size="lg"
              onClick={handleReplayPurchase}
              leftIcon={
                <Play
                  strokeWidth={1.85}
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              }
            >
              {EXPERIENCE_CONTENT.closingCtaLabel}
            </Button>
          </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
