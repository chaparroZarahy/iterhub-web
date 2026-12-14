"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Play } from "lucide-react";
import Image from "next/image";
import { Fragment } from "react";
import { Button, Container } from "@/components/ui";
import { cn } from "@/lib/cn";
import { fontHeading } from "@/lib/fonts";
import {
  CIRCUIT_DEMO_EVENT,
  HERO_CONTENT,
  SECTION_IDS,
} from "@/lib/constants";
import type { SectionBaseProps } from "@/types";

export type HeroProps = SectionBaseProps;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: EASE_OUT },
});

export function Hero({ id = SECTION_IDS.inicio, className }: HeroProps) {
  const headingId = `${id}-heading`;

  function handleStartCircuitDemo() {
    window.dispatchEvent(new CustomEvent(CIRCUIT_DEMO_EVENT));
  }

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        "relative flex min-h-svh flex-col justify-between overflow-hidden bg-navy pt-20 text-white",
        className
      )}
    >
      {/* Full-bleed editorial corporate photography + directional Ubuntec navy scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <Image
          src="/images/ubuntec-hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={90}
          className="scale-[1.03] object-cover object-[74%_center] blur-[3px] saturate-[0.72] contrast-[0.9] brightness-[0.92] md:object-[68%_center]"
        />

        {/* Mobile legibility wash */}
        <div className="absolute inset-0 bg-navy/78 md:hidden" />

        {/* Desktop editorial left-to-right scrim: deeper #071638 left -> subtle atmospheric right */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(7, 22, 56, 0.97) 0%, rgba(7, 22, 56, 0.93) 34%, rgba(7, 22, 56, 0.76) 56%, rgba(7, 22, 56, 0.56) 80%, rgba(7, 22, 56, 0.48) 100%)",
          }}
        />

        {/* Top & bottom subtle framing */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(7, 22, 56, 0.56) 0%, rgba(7, 22, 56, 0.06) 24%, rgba(7, 22, 56, 0.1) 78%, rgba(7, 22, 56, 0.9) 100%)",
          }}
        />
      </div>

      {/* Main Editorial Copy (left-framed so right photography breathes cleanly) */}
      <Container className="relative z-10 flex flex-1 items-center py-16 sm:py-24">
        <div className="max-w-2xl">
          <motion.p
            {...fadeUp(0.05)}
            style={{
              fontFamily:
                '"Avenir Next", Avenir, var(--font-manrope), "Segoe UI", system-ui, -apple-system, sans-serif',
            }}
            className="flex flex-wrap items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-mist-soft"
          >
            <span>UBUNTEC</span>
            <span className="text-accent" aria-hidden="true">
              /
            </span>
            <span>PORTAFOLIO Y ECOSISTEMA DIGITAL</span>
          </motion.p>

          <h1
            id={headingId}
            className={cn(
              "mt-6 font-heading font-normal",
              fontHeading.className
            )}
          >
            <motion.span
              {...fadeUp(0.14)}
              className="block text-[3.35rem] leading-[0.98] font-normal tracking-[-0.012em] text-white sm:text-[4.65rem] lg:text-[5.75rem]"
            >
              IA, comercio
            </motion.span>
            <motion.span
              {...fadeUp(0.2)}
              className="block text-[3.35rem] leading-[0.98] font-normal tracking-[-0.012em] text-white sm:text-[4.65rem] lg:text-[5.75rem]"
            >
              y financiación
            </motion.span>
            <motion.span
              {...fadeUp(0.26)}
              className="block text-[3.35rem] leading-[1.02] font-normal italic tracking-[-0.01em] text-[#ff621c] sm:text-[4.65rem] lg:text-[5.75rem]"
            >
              conectados.
            </motion.span>
          </h1>

          <motion.p
            {...fadeUp(0.32)}
            className="mt-7 max-w-[33rem] text-[15px] leading-[1.72] text-[#d2ddef] sm:text-[17px]"
          >
            {HERO_CONTENT.description}
          </motion.p>

          <motion.div
            {...fadeUp(0.42)}
            className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
          >
            <Button
              href={HERO_CONTENT.primaryCta.href}
              variant="primary"
              size="lg"
              rightIcon={
                <ArrowRight
                  strokeWidth={1.85}
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              }
            >
              {HERO_CONTENT.primaryCta.label}
            </Button>

            <Button
              href={HERO_CONTENT.secondaryCta.href}
              variant="outline"
              size="lg"
              onClick={handleStartCircuitDemo}
              leftIcon={
                <Play
                  strokeWidth={1.85}
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              }
            >
              {HERO_CONTENT.secondaryCta.label}
            </Button>
          </motion.div>
        </div>
      </Container>

      {/* Bottom editorial bar */}
      <Container className="relative z-10 pb-8 pt-4 sm:pb-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.56, ease: EASE_OUT }}
          className="flex items-center justify-between gap-4 border-t border-white/10 pt-5"
        >
          <p className="hidden items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/65 sm:flex">
            {HERO_CONTENT.models.map((model, index) => (
              <Fragment key={model}>
                {index > 0 ? (
                  <span className="text-accent" aria-hidden="true">
                    /
                  </span>
                ) : null}
                <a
                  href={`#${SECTION_IDS.modelos}`}
                  className="transition-colors hover:text-white"
                >
                  {model}
                </a>
              </Fragment>
            ))}
          </p>

          <a
            href={`#${SECTION_IDS.modelos}`}
            className="group ml-auto inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75 transition-colors hover:text-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>Desliza para explorar</span>
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
