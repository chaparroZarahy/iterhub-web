"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Play, Sun, X } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Button, Container } from "@/components/ui";
import { cn } from "@/lib/cn";
import { CIRCUIT_DEMO_EVENT, NAV_ITEMS, SECTION_IDS } from "@/lib/constants";
import type { NavItem, SectionId } from "@/types";

export interface NavbarProps {
  items?: readonly NavItem[];
  className?: string;
}

export function Navbar({ items = NAV_ITEMS, className }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>(
    SECTION_IDS.inicio
  );
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";
  const pathname = usePathname();
  const mobileNavId = useId();
  const isOnSinglePage = pathname === "/" || pathname === "/home";

  function resolveAnchorHref(hashHref: string): string {
    return isOnSinglePage ? hashHref : `/${hashHref}`;
  }

  useEffect(() => {
    function handleScroll() {
      const y = window.scrollY;
      setIsScrolled(y > 28);
      if (y < 90) {
        setActiveSection(SECTION_IDS.inicio);
      }
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.sectionId))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 90) {
          setActiveSection(SECTION_IDS.inicio);
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const nextId = visible[0]?.target.id as SectionId | undefined;
        if (nextId) {
          setActiveSection(nextId);
        }
      },
      {
        rootMargin: "-22% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  function handleLaunchDemo() {
    closeMobileMenu();
    window.dispatchEvent(new CustomEvent(CIRCUIT_DEMO_EVENT));
  }

  const navLinks = items.filter((item) => item.sectionId !== SECTION_IDS.inicio);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        isScrolled || mobileMenuOpen
          ? "border-b border-mist/15 bg-navy/92 backdrop-blur-xl dark:border-white/10 dark:bg-night/94"
          : "border-b border-transparent bg-gradient-to-b from-navy/85 via-navy/35 to-transparent dark:from-night/90 dark:via-night/45",
        className
      )}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-6">
          <a
            href={resolveAnchorHref(`#${SECTION_IDS.inicio}`)}
            onClick={() => {
              setActiveSection(SECTION_IDS.inicio);
              closeMobileMenu();
            }}
            aria-label="Ubuntec, inicio"
            className="inline-flex shrink-0 items-center py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-navy"
          >
            <Image
              src="/images/ubuntec-logo.png"
              alt="Logotipo institucional de Ubuntec"
              width={142}
              height={38}
              loading="eager"
              fetchPriority="high"
              className="h-8 w-auto object-contain sm:h-9"
            />
          </a>

          <div className="hidden items-center gap-8 xl:flex">
            <nav
              aria-label="Navegación principal"
              className="flex items-center gap-6"
            >
              {navLinks.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <a
                    key={item.href}
                    href={resolveAnchorHref(item.href)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "group relative whitespace-nowrap py-1.5 text-[11.5px] font-medium uppercase tracking-[0.09em] transition-colors duration-200",
                      isActive
                        ? "text-white"
                        : "text-white/78 hover:text-white"
                    )}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left bg-accent transition-transform duration-200",
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      )}
                    />
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
                }
                title={isDark ? "Modo claro" : "Modo oscuro"}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[8px] border border-white/25 bg-transparent text-white/85 transition-all duration-200 hover:-translate-y-[1.5px] hover:border-white/65 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {isDark ? (
                  <Sun
                    strokeWidth={1.85}
                    className="h-4 w-4 text-accent-soft"
                    aria-hidden="true"
                  />
                ) : (
                  <Moon
                    strokeWidth={1.85}
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                )}
              </button>

              <Button
                href={resolveAnchorHref(`#${SECTION_IDS.circuito}`)}
                variant="primary"
                size="sm"
                onClick={handleLaunchDemo}
                leftIcon={
                  <Play
                    strokeWidth={1.85}
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                }
              >
                Ver demo
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
              }
              title={isDark ? "Modo claro" : "Modo oscuro"}
              className="inline-flex h-9.5 w-9.5 cursor-pointer items-center justify-center rounded-[8px] border border-white/30 bg-transparent text-white/90 transition-all duration-200 hover:-translate-y-[1.5px] hover:border-white/70 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {isDark ? (
                <Sun
                  strokeWidth={1.85}
                  className="h-4 w-4 text-accent-soft"
                  aria-hidden="true"
                />
              ) : (
                <Moon
                  strokeWidth={1.85}
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileNavId}
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              className="inline-flex h-9.5 w-9.5 cursor-pointer items-center justify-center rounded-[8px] border border-white/30 bg-transparent text-white transition-all duration-200 hover:-translate-y-[1.5px] hover:border-white/70 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.nav
            id={mobileNavId}
            aria-label="Navegación móvil"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-mist/15 bg-navy/98 backdrop-blur-xl xl:hidden"
          >
            <Container className="py-6">
              <ul className="divide-y divide-white/[0.07]">
                {items.map((item) => {
                  const isActive = activeSection === item.sectionId;
                  return (
                    <li key={item.href}>
                      <a
                        href={resolveAnchorHref(item.href)}
                        onClick={closeMobileMenu}
                        aria-current={isActive ? "location" : undefined}
                        className={cn(
                          "flex items-center justify-between py-3.5 text-[12.5px] font-medium uppercase tracking-[0.1em] transition-colors",
                          isActive
                            ? "text-accent-soft"
                            : "text-white/85 hover:text-white"
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive ? (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-accent"
                          />
                        ) : null}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6">
                <Button
                  href={resolveAnchorHref(`#${SECTION_IDS.circuito}`)}
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={handleLaunchDemo}
                  leftIcon={
                    <Play
                      strokeWidth={1.85}
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  }
                >
                  Ver una compra en acción
                </Button>
              </div>
            </Container>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
