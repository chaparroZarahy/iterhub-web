"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeDollarSign,
  Headphones,
  PackageCheck,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  ShoppingCart,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button, Container, Reveal } from "@/components/ui";
import { cn } from "@/lib/cn";
import {
  CIRCUIT_CONTENT,
  CIRCUIT_DEMO_EVENT,
  SECTION_IDS,
} from "@/lib/constants";
import { fontHeading } from "@/lib/fonts";
import type {
  CircuitLinkStyle,
  CircuitNodeId,
  CircuitStepItem,
  SectionBaseProps,
} from "@/types";

export type EconomicCircuitProps = SectionBaseProps;

const NODE_POINTS: Record<CircuitNodeId, readonly [number, number]> = {
  client: [0.5, 0.14],
  store: [0.83, 0.5],
  merchant: [0.5, 0.86],
  entity: [0.17, 0.5],
};

const LINK_CURVES: Partial<
  Record<
    `${CircuitNodeId}-${CircuitNodeId}`,
    readonly [number, number, number, number]
  >
> = {
  "client-store": [0.74, 0.11, 0.89, 0.29],
  "store-merchant": [0.88, 0.71, 0.72, 0.89],
  "client-entity": [0.26, 0.11, 0.1, 0.29],
  "entity-store": [0.31, 0.77, 0.69, 0.77],
  "entity-merchant": [0.13, 0.71, 0.29, 0.89],
  "merchant-client": [0.71, 0.7, 0.71, 0.3],
};

const BASE_FAINT_LINKS: readonly (readonly [CircuitNodeId, CircuitNodeId])[] = [
  ["client", "store"],
  ["store", "merchant"],
  ["client", "entity"],
  ["entity", "store"],
  ["entity", "merchant"],
];

function bezierPoint(
  start: readonly [number, number],
  c1: readonly [number, number],
  c2: readonly [number, number],
  end: readonly [number, number],
  t: number
): [number, number] {
  const m = 1 - t;
  return [
    m * m * m * start[0] +
      3 * m * m * t * c1[0] +
      3 * m * t * t * c2[0] +
      t * t * t * end[0],
    m * m * m * start[1] +
      3 * m * m * t * c1[1] +
      3 * m * t * t * c2[1] +
      t * t * t * end[1],
  ];
}

function StepIcon({ kind }: { kind: CircuitStepItem["iconKind"] }) {
  switch (kind) {
    case "catalog":
      return <Headphones className="h-4 w-4" aria-hidden="true" />;
    case "cart":
      return <ShoppingCart className="h-4 w-4" aria-hidden="true" />;
    case "finance":
      return <BadgeDollarSign className="h-4 w-4" aria-hidden="true" />;
    case "delivery":
      return <PackageCheck className="h-4 w-4" aria-hidden="true" />;
    case "payment":
      return <RefreshCw className="h-4 w-4" aria-hidden="true" />;
  }
}

export function EconomicCircuit({
  id = SECTION_IDS.circuito,
  className,
}: EconomicCircuitProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const headingId = `${id}-heading`;

  const currentStep = CIRCUIT_CONTENT.steps[stepIndex];
  const isLastStep = stepIndex === CIRCUIT_CONTENT.steps.length - 1;

  const highlightedNodes = useMemo(() => {
    const nodes = new Set<CircuitNodeId>();
    currentStep.links.forEach(([from, to]) => {
      nodes.add(from);
      nodes.add(to);
    });
    return nodes;
  }, [currentStep]);

  useEffect(() => {
    function handleStartDemo() {
      setStepIndex(0);
      setIsPlaying(true);
    }

    window.addEventListener(CIRCUIT_DEMO_EVENT, handleStartDemo);
    return () =>
      window.removeEventListener(CIRCUIT_DEMO_EVENT, handleStartDemo);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setTimeout(() => {
      if (stepIndex >= CIRCUIT_CONTENT.steps.length - 1) {
        setIsPlaying(false);
        return;
      }
      setStepIndex((prev) => prev + 1);
    }, 5200);

    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId = 0;

    function drawLink(
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number,
      from: CircuitNodeId,
      to: CircuitNodeId,
      style: CircuitLinkStyle | "faint",
      time: number
    ) {
      const curve = LINK_CURVES[`${from}-${to}`];
      if (!curve) return;

      const toPx = ([x, y]: readonly [number, number]): [number, number] => [
        x * width,
        y * height,
      ];
      const start = toPx(NODE_POINTS[from]);
      const end = toPx(NODE_POINTS[to]);
      const [ax, ay, bx, by] = curve;
      const c1 = toPx([ax, ay]);
      const c2 = toPx([bx, by]);

      const isFaint = style === "faint";
      const strokeColor = style === "money" ? "#ff5100" : "#9fbfbf";

      ctx.strokeStyle = isFaint ? "rgba(159, 191, 191, 0.2)" : strokeColor;
      ctx.lineWidth = isFaint ? 1 : 2.1;
      ctx.setLineDash(isFaint ? [3, 7] : []);
      ctx.beginPath();
      ctx.moveTo(start[0], start[1]);
      ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], end[0], end[1]);
      ctx.stroke();
      ctx.setLineDash([]);

      if (isFaint) return;

      const [axPt, ayPt] = bezierPoint(start, c1, c2, end, 0.76);
      const [bxPt, byPt] = bezierPoint(start, c1, c2, end, 0.73);
      const angle = Math.atan2(ayPt - byPt, axPt - bxPt);
      ctx.beginPath();
      ctx.moveTo(
        axPt - 8 * Math.cos(angle - 0.48),
        ayPt - 8 * Math.sin(angle - 0.48)
      );
      ctx.lineTo(axPt, ayPt);
      ctx.lineTo(
        axPt - 8 * Math.cos(angle + 0.48),
        ayPt - 8 * Math.sin(angle + 0.48)
      );
      ctx.stroke();

      const progress = 0.13 + 0.69 * ((time * 0.55) % 1);
      const [dotX, dotY] = bezierPoint(start, c1, c2, end, progress);
      ctx.fillStyle = strokeColor;
      ctx.shadowBlur = 12;
      ctx.shadowColor = strokeColor;
      ctx.beginPath();
      ctx.arc(dotX, dotY, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    function render(ms: number) {
      if (!canvas) return;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const px = Math.round(width * ratio);
      const py = Math.round(height * ratio);
      if (canvas.width !== px || canvas.height !== py) {
        canvas.width = px;
        canvas.height = py;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const time = reducedMotion.matches ? 0 : ms / 1000;
      const radius = Math.min(width, height) * 0.22;

      ctx.strokeStyle = "rgba(159, 191, 191, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, radius, 0, Math.PI * 2);
      ctx.stroke();

      BASE_FAINT_LINKS.forEach(([from, to]) =>
        drawLink(ctx, width, height, from, to, "faint", time)
      );

      currentStep.links.forEach(([from, to, style], idx) =>
        drawLink(ctx, width, height, from, to, style, time + idx * 0.61)
      );
    }

    function loop(ms: number) {
      render(ms);
      frameId = window.requestAnimationFrame(loop);
    }

    function start() {
      window.cancelAnimationFrame(frameId);
      render(performance.now());
      if (!document.hidden && !reducedMotion.matches) {
        frameId = window.requestAnimationFrame(loop);
      }
    }

    start();

    const resizeObserver = new ResizeObserver(() => start());
    resizeObserver.observe(canvas);
    document.addEventListener("visibilitychange", start);
    reducedMotion.addEventListener("change", start);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", start);
      reducedMotion.removeEventListener("change", start);
    };
  }, [currentStep]);

  const handleNext = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => (prev + 1) % CIRCUIT_CONTENT.steps.length);
  }, []);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (!prev && stepIndex === CIRCUIT_CONTENT.steps.length - 1) {
        setStepIndex(0);
      }
      return !prev;
    });
  }, [stepIndex]);

  function handleSelectStep(index: number) {
    setIsPlaying(false);
    setStepIndex(index);
  }

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("bg-navy py-24 text-white sm:py-32", className)}
    >
      <Container>
        {/* Asymmetric Monumental Header */}
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 text-[12px] font-normal uppercase tracking-[0.2em] text-accent-soft">
              <span
                aria-hidden="true"
                className="inline-block h-[1px] w-5 bg-accent"
              />
              <span>{CIRCUIT_CONTENT.eyebrow}</span>
            </p>

            <h2
              id={headingId}
              className={cn("mt-4 font-heading font-normal", fontHeading.className)}
            >
              <span className="block font-heading text-[2.4rem] leading-[0.99] font-normal tracking-[-0.014em] text-white sm:text-[3.15rem] lg:text-[3.75rem]">
                Una compra financiada
              </span>
              <span className="mt-0.5 block font-heading text-[2.4rem] leading-[1.02] font-normal italic tracking-[-0.01em] text-[#ff621c] sm:text-[3.15rem] lg:text-[3.75rem]">
                dentro del ecosistema.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-[16.5px] leading-[1.68] tracking-[0.01em] text-[#c6d6ee] lg:col-span-5 lg:justify-self-end lg:pb-1 sm:text-[18px]">
            {CIRCUIT_CONTENT.description}
          </p>
          </div>
        </Reveal>

        {/* Connected Horizontal 5-Step Pipeline */}
        <Reveal delay={0.1}>
          <div
            role="group"
            aria-label="Pasos de la compra"
            className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-5"
          >
          {CIRCUIT_CONTENT.steps.map((step, index) => {
            const isSelected = index === stepIndex;
            return (
              <button
                key={step.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSelectStep(index)}
                className={cn(
                  "group flex cursor-pointer flex-col justify-between border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  isSelected
                    ? "border-accent bg-brand/90 text-white"
                    : "border-mist/20 bg-white/[0.03] text-white/75 hover:border-mist/45 hover:bg-white/[0.06] hover:text-white"
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "text-[12px] tracking-[0.14em] tabular-nums",
                      isSelected ? "text-accent-soft" : "text-mist"
                    )}
                  >
                    0{index + 1}
                  </span>
                  <span
                    className={cn(
                      isSelected ? "text-accent-soft" : "text-mist/70"
                    )}
                  >
                    <StepIcon kind={step.iconKind} />
                  </span>
                </div>

                <span className="mt-4 block text-[13.5px] font-normal uppercase tracking-[0.11em]">
                  {step.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Unified Interactive Stage: Animated Flow Canvas + Editorial White Journey Panel */}
        <div className="mt-5 grid overflow-hidden border border-mist/20 lg:grid-cols-12">
          <div
            aria-label="Participantes de la compra"
            className="relative min-h-[340px] bg-[#09193c] sm:min-h-[380px] lg:col-span-7"
          >
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            />

            {CIRCUIT_CONTENT.nodes.map((node) => {
              const isActive = highlightedNodes.has(node.id);
              return (
                <div
                  key={node.id}
                  style={{
                    left: `${node.x * 100}%`,
                    top: `${node.y * 100}%`,
                  }}
                  className={cn(
                    "absolute z-10 grid min-h-[54px] min-w-[96px] max-w-[148px] -translate-x-1/2 -translate-y-1/2 place-content-center border px-3 py-2 text-center transition-all duration-300 sm:min-w-[126px]",
                    isActive
                      ? "border-accent bg-brand text-white shadow-[0_0_24px_rgba(255,81,0,0.3)]"
                      : "border-mist/30 bg-navy/95 text-white/85"
                  )}
                >
                  <strong className="text-[12.5px] leading-tight font-normal uppercase tracking-[0.1em] sm:text-[13px]">
                    {node.label}
                  </strong>
                  <small className="mt-0.5 text-[11.5px] leading-tight tracking-[0.02em] text-mist-soft">
                    {node.role}
                  </small>
                </div>
              );
            })}

            <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-36 -translate-x-1/2 -translate-y-1/2 text-center">
              <strong className="block text-[16px] font-normal uppercase tracking-[0.18em] text-white sm:text-[17px]">
                {CIRCUIT_CONTENT.coreTitle}
              </strong>
              <small className="mt-1 block text-[11px] uppercase tracking-[0.18em] text-mist">
                {CIRCUIT_CONTENT.coreSubtitle}
              </small>
            </div>
          </div>

          {/* Crisp White Editorial Detail Panel */}
          <div className="flex flex-col justify-between bg-white p-7 text-brand sm:p-9 lg:col-span-5">
            <div>
              <p className="text-[11.5px] font-normal uppercase tracking-[0.2em] tabular-nums text-accent">
                Paso 0{stepIndex + 1} de 0{CIRCUIT_CONTENT.steps.length} ·
                Demostración
              </p>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  <h3
                    className={cn(
                      "mt-3 font-heading text-[1.7rem] leading-[1.12] font-normal tracking-[-0.01em] text-brand sm:text-[1.9rem]",
                      fontHeading.className
                    )}
                  >
                    {currentStep.title}
                  </h3>

                  <p className="mt-3 min-h-[4rem] text-[15.5px] leading-[1.64] tracking-[0.01em] text-muted-foreground">
                    {currentStep.description}
                  </p>

                  <div className="my-6 border-y border-brand/12 bg-paper px-4 py-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-[13px] font-normal uppercase tracking-[0.1em] text-brand">
                        <span className="text-accent">
                          <StepIcon kind={currentStep.iconKind} />
                        </span>
                        <span>{currentStep.area}</span>
                      </span>
                      <span className="text-[11px] font-normal uppercase tracking-[0.16em] text-brand">
                        {currentStep.badge}
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-baseline justify-between gap-2 text-[13.5px] tracking-[0.01em] text-muted-foreground">
                      <span>{currentStep.detail}</span>
                      {currentStep.value ? (
                        <strong className="shrink-0 text-[15.5px] font-normal tracking-[0.03em] tabular-nums text-brand">
                          {currentStep.value}
                        </strong>
                      ) : null}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={handleNext}
                leftIcon={
                  isLastStep ? (
                    <RotateCcw
                      strokeWidth={1.85}
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-rotate-45"
                    />
                  ) : undefined
                }
                rightIcon={
                  !isLastStep ? (
                    <ArrowRight
                      strokeWidth={1.85}
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  ) : undefined
                }
              >
                {isLastStep ? "Reiniciar" : "Siguiente paso"}
              </Button>

              <Button
                type="button"
                variant="outlineLight"
                size="sm"
                aria-pressed={isPlaying}
                onClick={handleTogglePlay}
                leftIcon={
                  isPlaying ? (
                    <Pause strokeWidth={1.85} className="h-3.5 w-3.5" />
                  ) : (
                    <Play strokeWidth={1.85} className="h-3.5 w-3.5" />
                  )
                }
              >
                {isPlaying ? "Pausar" : "Reproducir"}
              </Button>
            </div>
          </div>
        </div>

        {/* Clean editorial legend */}
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-[13.5px] tracking-[0.015em] text-mist-soft">
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-[2px] w-5 bg-accent"
            />
            <span>{CIRCUIT_CONTENT.legendMoney}</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-[2px] w-5 bg-mist"
            />
            <span>{CIRCUIT_CONTENT.legendOperation}</span>
          </span>
          <span className="text-white/55">{CIRCUIT_CONTENT.disclaimer}</span>
        </div>
        </Reveal>

        <div className="sr-only" aria-live="polite">
          Paso {stepIndex + 1}. {currentStep.title}. {currentStep.description}
        </div>
      </Container>
    </section>
  );
}
