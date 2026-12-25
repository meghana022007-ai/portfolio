"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { CINEMATIC_EASE, MOTION_DURATION, SNAP_SPRING } from "@/lib/motion";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const orderedIds = [
      "hero",
      "about",
      "skills",
      "projects",
      "experience",
      "education",
      "contact",
    ];

    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 40);

      const anchor = window.innerHeight * 0.35;
      let current = "hero";

      for (const id of orderedIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const measureEl =
          id === "projects"
            ? ((el.querySelector(".pin-spacer") as HTMLElement | null) ?? el)
            : el;
        const rect = measureEl.getBoundingClientRect();
        if (rect.top <= anchor) {
          current = id === "education" ? "experience" : id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        current = "contact";
      }

      setActiveId(current);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  // Mobile menu keyboard handling, body scroll lock, Lenis pause & focus restoration
  useEffect(() => {
    if (!menuOpen) return;

    window.__lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    triggerRef.current?.focus();
  };

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (!target) return;

    const offset = id === "hero" || id === "projects" ? 0 : -24;
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset, duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-[40] pointer-events-none px-4 sm:px-6 lg:px-10 pt-[max(0.875rem,env(safe-area-inset-top))] sm:pt-4"
      >
        <div
          className={cn(
            "pointer-events-auto mx-auto max-w-[1440px] flex items-center justify-between rounded-full px-4 sm:px-5 h-12 transition-all duration-300",
            scrolled
              ? "bg-charcoal/92 backdrop-blur-md border border-hairline shadow-[0_10px_32px_rgba(0,0,0,0.45)]"
              : "bg-charcoal/65 backdrop-blur-sm border border-hairline"
          )}
        >
          {/* Minimal MN. Monogram */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("hero");
            }}
            className="inline-flex items-baseline group py-1"
            aria-label="MN. — Meghana N, back to top"
          >
            <span className="font-editorial-display text-lg tracking-[0.06em] text-ink">
              MN
            </span>
            <span className="font-editorial-display text-lg text-accent transition-transform duration-200 group-hover:translate-x-[1px]">
              .
            </span>
          </a>

          {/* Desktop links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {PORTFOLIO_DATA.navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative px-3.5 py-1.5 text-[13px] font-medium tracking-[0.01em] rounded-full transition-colors duration-200 whitespace-nowrap",
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={SNAP_SPRING}
                      className="absolute inset-0 rounded-full bg-accent/14 border border-hairline-strong -z-10"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <a
              href={PORTFOLIO_DATA.contact.resumePath}
              download="Meghana-N-Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-accent hover:bg-accent-hover text-charcoal text-[12px] font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap"
            >
              <span>Résumé</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-hairline hover:border-hairline-strong text-ink hover:bg-surface transition-colors duration-200 cursor-pointer"
            >
              {menuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: MOTION_DURATION.micro }}
            className="fixed inset-0 z-[60] bg-charcoal/96 backdrop-blur-lg lg:hidden flex flex-col justify-between px-6 pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] pb-[max(2.25rem,env(safe-area-inset-bottom))] overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="fixed top-[max(1rem,env(safe-area-inset-top))] right-4 inline-flex items-center justify-center w-11 h-11 rounded-full border border-hairline-strong text-ink cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              {PORTFOLIO_DATA.navItems.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: MOTION_DURATION.component,
                    delay: idx * 0.04,
                    ease: CINEMATIC_EASE,
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  aria-current={activeId === item.id ? "location" : undefined}
                  className={cn(
                    "flex items-baseline gap-4 py-3 border-b border-hairline transition-colors",
                    activeId === item.id ? "text-ink" : "text-muted hover:text-ink"
                  )}
                >
                  <span className="text-xs tracking-[0.2em] text-accent">
                    0{idx + 1}
                  </span>
                  <span className="font-editorial-display text-4xl sm:text-5xl tracking-tight">
                    {item.label.toUpperCase()}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-4">
              <a
                href={PORTFOLIO_DATA.contact.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 w-full h-12 rounded-full bg-accent hover:bg-accent-hover text-charcoal text-sm font-semibold tracking-wide transition-colors"
              >
                <span>View résumé</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <p className="text-xs text-muted text-center tracking-wide">
                {PORTFOLIO_DATA.contact.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
