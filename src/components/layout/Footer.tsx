import Image from "next/image";
import { Container } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { COPYRIGHT_YEAR, NAV_ITEMS, SECTION_IDS } from "@/lib/constants";
import type { NavItem } from "@/types";

export interface FooterProps {
  items?: readonly NavItem[];
  className?: string;
}

export function Footer({ items = NAV_ITEMS, className }: FooterProps) {
  const footerLinks = items.filter(
    (item) => item.sectionId !== SECTION_IDS.inicio
  );

  return (
    <footer className={cn("bg-navy text-white", className)}>
      <Container className="py-12 sm:py-14">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <a
            href={`#${SECTION_IDS.inicio}`}
            aria-label="Ubuntec, volver al inicio"
            className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Image
              src="/images/ubuntec-logo.png"
              alt="Ubuntec"
              width={136}
              height={37}
              className="h-8 w-auto object-contain"
            />
          </a>

          <nav
            aria-label="Enlaces del pie de página"
            className="flex flex-wrap gap-x-7 gap-y-3"
          >
            {footerLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium tracking-[0.04em] text-white/70 transition-colors hover:text-accent-soft"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-mist sm:flex-row sm:items-center">
          <p>
            © {COPYRIGHT_YEAR} {siteConfig.name}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
            IA · Comercio · Financiación · Asistencias
          </p>
        </div>
      </Container>
    </footer>
  );
}
