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
        "relative flex min-h-svh flex-col justify-between overflow-hidden bg-navy pt-20 text-white transition-colors duration-300 dark:bg-night",
        className
      )}
    >
      {/* Full-bleed editorial corporate photography + directional Ubuntec navy scrim */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
        <Image
          src="/images/ubuntec-hero.jpg"
          alt="Entorno corporativo y tecnológico de Ubuntec: inteligencia artificial, comercio digital y ecosistemas conectados"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          quality={85}
          className="scale-[1.03] object-cover object-[74%_center] blur-[3px] saturate-[0.72] contrast-[0.9] brightness-[0.92] md:object-[68%_center]"
        />

        {/* Mobile legibility wash */}
        <div aria-hidden="true" className="absolute inset-0 bg-navy/78 md:hidden" />

        {/* Desktop editorial left-to-right scrim: deeper #071638 left -> subtle atmospheric right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(7, 22, 56, 0.97) 0%, rgba(7, 22, 56, 0.93) 34%, rgba(7, 22, 56, 0.76) 56%, rgba(7, 22, 56, 0.56) 80%, rgba(7, 22, 56, 0.48) 100%)",
          }}
        />

        {/* Top & bottom subtle framing */}
        <div
          aria-hidden="true"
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
            className="flex flex-wrap items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.1em] text-mist-soft"
          >
            <span
              aria-hidden="true"
              className="inline-block h-[1px] w-5 bg-accent"
            />
            <span>UBUNTEC</span>
            <span className="text-accent" aria-hidden="true">
              /
            </span>
            <span>PORTAFOLIO Y ECOSISTEMA DIGITAL</span>
          </motion.p>

          <h1
            id={headingId}
            className={cn(
              "mt-6 font-heading font-bold",
              fontHeading.className
            )}
          >
            <motion.span
              {...fadeUp(0.14)}
              className="block text-[2.65rem] leading-[0.98] font-bold tracking-[-0.032em] text-white sm:text-[3.75rem] lg:text-[4.55rem]"
            >
              IA, comercio
            </motion.span>
            <motion.span
              {...fadeUp(0.2)}
              className="block text-[2.65rem] leading-[0.98] font-bold tracking-[-0.032em] text-white sm:text-[3.75rem] lg:text-[4.55rem]"
            >
              y financiación
            </motion.span>
            <motion.span
              {...fadeUp(0.26)}
              className="block text-[2.65rem] leading-[1.02] font-bold tracking-[-0.032em] text-[#ff621c] sm:text-[3.75rem] lg:text-[4.55rem]"
            >
              conectados.
            </motion.span>
          </h1>

          <motion.p
            {...fadeUp(0.32)}
            className="mt-7 max-w-[34rem] text-[17px] leading-[1.6] font-normal text-[#d2ddef]"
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
          <p className="hidden items-center gap-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/70 sm:flex">
            {HERO_CONTENT.models.map((model, index) => (
              <Fragment key={model}>
                {index > 0 ? (
                  <span className="text-accent" aria-hidden="true">
                    /
                  </span>
                ) : null}
                <a
                  href={`#${SECTION_IDS.modelos}`}
                  aria-label={`Explorar modelo ${model} de Ubuntec`}
                  className="transition-colors hover:text-white"
                >
                  {model}
                </a>
              </Fragment>
            ))}
          </p>

          <a
            href={`#${SECTION_IDS.modelos}`}
            aria-label="Desliza para explorar los modelos de negocio de Ubuntec"
            className="group ml-auto inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white/80 transition-colors hover:text-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
