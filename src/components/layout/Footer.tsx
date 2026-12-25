"use client";

import { ArrowUp } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { prefersReducedMotion } from "@/lib/motion";

export function Footer() {
  const scrollToTop = () => {
    const reduced = prefersReducedMotion();
    if (window.__lenis && !reduced) {
      window.__lenis.scrollTo(0, { duration: 1.05 });
      return;
    }

    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
      return;
    }

    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className="relative z-[20] w-full bg-charcoal border-t border-hairline px-5 sm:px-8 lg:px-12 pt-7 pb-[max(1.75rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-[1440px] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-baseline font-editorial-display text-sm tracking-[0.06em] text-ink">
            MN<span className="text-accent">.</span>
          </span>
          <span aria-hidden="true" className="text-subtle">
            /
          </span>
          <span>
            &copy; {new Date().getFullYear()} {PORTFOLIO_DATA.identity.fullName}
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={PORTFOLIO_DATA.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] sm:min-h-0 text-[11px] uppercase tracking-[0.18em] text-muted hover:text-ink transition-colors duration-200 focus-visible:outline-accent"
          >
            LinkedIn
          </a>
          <a
            href={PORTFOLIO_DATA.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] sm:min-h-0 text-[11px] uppercase tracking-[0.18em] text-muted hover:text-ink transition-colors duration-200 focus-visible:outline-accent"
          >
            GitHub
          </a>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="group inline-flex items-center gap-2 min-h-[44px] sm:min-h-0 text-[11px] uppercase tracking-[0.2em] text-ink/88 hover:text-accent transition-colors duration-200 cursor-pointer focus-visible:outline-accent"
          aria-label="Scroll back to top"
        >
          <span>BACK TO TOP</span>
          <ArrowUp
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </footer>
  );
}
