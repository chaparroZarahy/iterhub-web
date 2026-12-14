"use client";

import { Play } from "lucide-react";
import { Button, Container } from "@/components/ui";
import { cn } from "@/lib/cn";
import {
  CIRCUIT_DEMO_EVENT,
  EXPERIENCE_CONTENT,
  SECTION_IDS,
} from "@/lib/constants";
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
        {/* Editorial Manifesto Header (inspired by Iterhub's Sobre Iterhub / Ecosistema) */}
        <div className="max-w-4xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            {EXPERIENCE_CONTENT.eyebrow}
          </p>

          <h2 id={headingId} className="mt-4">
            <span className="block font-heading text-[2.65rem] leading-[1.02] font-normal tracking-[-0.012em] text-brand sm:text-[3.65rem] lg:text-[4.3rem]">
              Del taller a
            </span>
            <span className="mt-0.5 block font-heading text-[2.65rem] leading-[1.04] font-normal italic tracking-[-0.01em] text-accent sm:text-[3.65rem] lg:text-[4.3rem]">
              la tienda digital.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {EXPERIENCE_CONTENT.description}
          </p>
        </div>

        {/* Hairline Horizontal Case Index (no repetitive boxed cards) */}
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

              <h3 className="font-sans text-lg leading-snug font-bold tracking-[-0.02em] text-brand sm:text-xl md:col-span-4">
                {item.title}
              </h3>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base md:col-span-5">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        {/* Clean Editorial Closing Callout */}
        <div className="mt-16 grid items-center gap-8 border-l-[3px] border-accent pl-6 sm:pl-8 lg:grid-cols-12">
          <p className="font-heading text-2xl leading-snug font-normal italic text-brand sm:text-[1.85rem] lg:col-span-8">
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
      </Container>
    </section>
  );
}
