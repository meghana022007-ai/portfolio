"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { CINEMATIC_EASE } from "@/lib/motion";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", ...PORTFOLIO_DATA.navItems.map((i) => i.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sectionIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (!target) return;

    if (window.__lenis) {
      window.__lenis.scrollTo(target, {
        offset: id === "hero" || id === "projects" ? 0 : -16,
        duration: 1.15,
      });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.65, ease: CINEMATIC_EASE }}
        className="fixed top-0 inset-x-0 z-[40] pointer-events-none px-4 sm:px-6 lg:px-10 pt-4 sm:pt-5"
      >
        <div
          className={cn(
            "pointer-events-auto mx-auto max-w-[1440px] flex items-center justify-between rounded-full px-4 sm:px-5 h-12 sm:h-13 transition-all duration-500",
            scrolled
              ? "bg-charcoal/92 backdrop-blur-xl border border-hairline shadow-[0_14px_44px_rgba(0,0,0,0.52)]"
              : "bg-charcoal/60 backdrop-blur-md border border-hairline"
          )}
        >
          {/* Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("hero");
            }}
            className="inline-flex items-center gap-2 group"
            aria-label="Meghana N — back to top"
          >
            <span className="font-editorial-display text-lg tracking-wider text-ink">
              MEGHANA
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125" />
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
                  className={cn(
                    "relative px-3.5 py-1.5 text-[13px] font-medium tracking-wide rounded-full transition-colors duration-250 whitespace-nowrap",
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-accent/15 border border-accent/25 -z-10"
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
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-accent hover:bg-accent-hover text-charcoal text-[12px] font-semibold tracking-wide transition-colors duration-250 whitespace-nowrap"
            >
              <span>Résumé</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-hairline text-ink hover:bg-accent/10 transition-colors cursor-pointer"
            >
              {menuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[45] bg-charcoal/96 backdrop-blur-xl lg:hidden flex flex-col justify-between p-6 pt-24 pb-10"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="fixed top-5 right-5 inline-flex items-center justify-center w-10 h-10 rounded-full border border-hairline text-ink cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <nav className="flex flex-col gap-3">
              {PORTFOLIO_DATA.navItems.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: CINEMATIC_EASE,
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={cn(
                    "flex items-baseline gap-4 py-2 border-b border-hairline",
                    activeId === item.id ? "text-ink" : "text-muted"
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
                download="Meghana-N-Resume.pdf"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-accent hover:bg-accent-hover text-charcoal text-sm font-semibold tracking-wide transition-colors"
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
