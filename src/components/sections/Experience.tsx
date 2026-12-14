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
      className={cn(
        "bg-surface py-24 text-foreground transition-colors duration-300 dark:bg-night sm:py-32",
        className
      )}
    >
      <Container>
        {/* Editorial Manifesto Header */}
        <Reveal>
          <div className="max-w-4xl">
          <p className="inline-flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.1em] text-accent">
            <span
              aria-hidden="true"
              className="inline-block h-[1px] w-5 bg-accent"
            />
            <span>{EXPERIENCE_CONTENT.eyebrow}</span>
          </p>

          <h2
            id={headingId}
            className={cn("mt-4 font-heading font-semibold", fontHeading.className)}
          >
            <span className="block font-heading text-[2.1rem] leading-[1.04] font-semibold tracking-[-0.028em] text-foreground sm:text-[2.9rem] lg:text-[3.4rem]">
              Del taller a
            </span>
            <span className="mt-0.5 block font-heading text-[2.1rem] leading-[1.06] font-semibold tracking-[-0.028em] text-accent sm:text-[2.9rem] lg:text-[3.4rem]">
              la tienda digital.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-[17px] leading-[1.6] font-normal text-muted-foreground">
            {EXPERIENCE_CONTENT.description}
          </p>
          </div>
        </Reveal>

        {/* Hairline Horizontal Case Index */}
        <Reveal delay={0.08}>
          <div className="mt-16 border-t border-border">
          {EXPERIENCE_CONTENT.cases.map((item, index) => (
            <article
              key={item.id}
              className="grid gap-4 border-b border-border py-8 transition-colors hover:bg-paper/60 dark:hover:bg-surface-card/45 sm:py-10 md:grid-cols-12 md:items-center md:gap-8"
            >
              <div className="flex items-center gap-3 md:col-span-3">
                <span className="text-[13px] font-normal tracking-[0.06em] tabular-nums text-muted-foreground/75">
                  0{index + 1}
                </span>
                <p className="text-[14px] font-semibold uppercase tracking-[0.08em] text-accent">
                  {item.category}
                </p>
              </div>

              <h3
                className={cn(
                  "font-heading text-[25px] leading-[1.22] font-semibold tracking-[-0.02em] text-foreground md:col-span-4",
                  fontHeading.className
                )}
              >
                {item.title}
              </h3>

              <p className="text-[17px] leading-[1.6] font-normal text-muted-foreground md:col-span-5">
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
              "font-heading text-[25px] leading-[1.35] font-semibold tracking-[-0.02em] text-foreground lg:col-span-8",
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
