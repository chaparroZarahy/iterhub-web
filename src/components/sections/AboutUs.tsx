import { Container, Reveal } from "@/components/ui";
import { cn } from "@/lib/cn";
import { ABOUT_US_CONTENT, SECTION_IDS } from "@/lib/constants";
import { fontHeading } from "@/lib/fonts";
import type { SectionBaseProps } from "@/types";

export type AboutUsProps = SectionBaseProps;

export function AboutUs({ id = SECTION_IDS.nosotros, className }: AboutUsProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        "border-b border-border bg-paper-alt py-24 text-foreground transition-colors duration-300 dark:bg-paper sm:py-32 lg:py-36",
        className
      )}
    >
      <Container>
        <Reveal>
          <p className="inline-flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.1em] text-accent">
            <span
              aria-hidden="true"
              className="inline-block h-[1px] w-5 bg-accent"
            />
            <span>{ABOUT_US_CONTENT.eyebrow}</span>
          </p>

          <h2
            id={headingId}
            className={cn(
              "mt-5 max-w-4xl font-heading font-semibold",
              fontHeading.className
            )}
          >
            <span className="block text-[2.25rem] leading-[1.04] font-semibold tracking-[-0.03em] text-foreground sm:text-[3.1rem] lg:text-[3.65rem]">
              {ABOUT_US_CONTENT.titleLineOne}
            </span>
            <span className="mt-1 block text-[2.25rem] leading-[1.06] font-semibold tracking-[-0.03em] text-foreground sm:text-[3.1rem] lg:text-[3.65rem]">
              {ABOUT_US_CONTENT.titleLineTwoPrefix}{" "}
              <span className="text-accent">{ABOUT_US_CONTENT.titleAccent}</span>
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid items-start gap-6 border-t border-border pt-10 sm:mt-14 sm:pt-12 md:grid-cols-12 md:gap-8">
            <div aria-hidden="true" className="hidden pt-3 md:col-span-4 md:block">
              <span className="block h-[2px] w-12 bg-accent" />
            </div>

            <div className="md:col-span-8">
              <p className="max-w-2xl text-[17px] leading-[1.6] font-normal text-muted-foreground">
                {ABOUT_US_CONTENT.description}
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
