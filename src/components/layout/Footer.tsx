"use client";

import { ArrowUp } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Footer() {
  const scrollTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative z-[20] w-full bg-obsidian border-t border-ivory/10 px-5 sm:px-8 lg:px-12 py-8">
      <div className="mx-auto max-w-[1440px] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <div className="flex items-center gap-3">
          <span className="font-editorial-display text-sm tracking-wider text-ivory">
            {PORTFOLIO_DATA.identity.firstName}
          </span>
          <span aria-hidden="true" className="text-subtle">
            /
          </span>
          <span>
            &copy; {new Date().getFullYear()} {PORTFOLIO_DATA.identity.fullName}
          </span>
        </div>

        <p className="text-[11px] tracking-wide text-subtle text-center">
          Built with Next.js, TypeScript, Tailwind CSS, GSAP &amp; Lenis &middot;{" "}
          {PORTFOLIO_DATA.identity.location}
        </p>

        <button
          type="button"
          onClick={scrollTop}
          className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-ivory/80 hover:text-accent transition-colors cursor-pointer"
          aria-label="Scroll back to top"
        >
          <span>Top</span>
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
