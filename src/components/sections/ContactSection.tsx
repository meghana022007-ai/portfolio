"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AlertCircle, ArrowUpRight, Check, Copy } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

type CopyStatus = "idle" | "copied" | "failed";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          once: true,
        },
      });

      tl.from("[data-contact-label]", { opacity: 0, y: 12, duration: 0.42 })
        .from(
          "[data-contact-heading]",
          {
            clipPath: "inset(0% 0% 100% 0%)",
            y: 24,
            duration: 0.72,
            ease: "power4.out",
            clearProps: "clipPath",
          },
          0.08
        )
        .from(
          "[data-contact-portrait]",
          { opacity: 0, y: 24, duration: 0.85, ease: "power3.out" },
          0.14
        )
        .from("[data-contact-copy]", { opacity: 0, y: 14, duration: 0.5 }, 0.22)
        .from(
          "[data-contact-email]",
          { opacity: 0, y: 14, duration: 0.5 },
          0.28
        )
        .from(
          "[data-contact-link]",
          { opacity: 0, y: 12, duration: 0.44, stagger: 0.06 },
          0.36
        );

      // Subtle scroll-linked parallax strictly inside Contact (never leaves section bounds)
      if (portraitWrapRef.current) {
        gsap.fromTo(
          portraitWrapRef.current,
          { y: 18 },
          {
            y: -12,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 0.8,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
      setCopyStatus("failed");
      timerRef.current = window.setTimeout(() => setCopyStatus("idle"), 2600);
      return;
    }

    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.contact.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }

    timerRef.current = window.setTimeout(() => setCopyStatus("idle"), 2400);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Get in Touch"
      className="relative z-[20] w-full bg-surface pt-16 sm:pt-20 lg:pt-22 pb-0 px-5 sm:px-8 lg:px-12 overflow-x-clip overflow-y-clip"
    >
      {/* Subtle desaturated lavender closing ambient wash strictly behind composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 62% at 78% 64%, rgba(180, 164, 213, 0.14) 0%, rgba(24, 23, 31, 0.25) 48%, rgba(16, 16, 20, 0) 78%)",
        }}
      />

      <div
        aria-hidden="true"
        className="relative z-10 mx-auto max-w-[1440px] border-t border-hairline mb-10 sm:mb-12"
      />

      {/* Asymmetric editorial closing layout (~62% content / ~38% character) */}
      <div className="relative z-10 mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
        {/* Left content area */}
        <div className="lg:col-span-7 xl:col-span-8 pb-4 lg:pb-20">
          <div data-contact-label>
            <SectionLabel index="06" label="GET IN TOUCH" />
          </div>

          <div data-contact-heading className="mt-6">
            <h2 className="font-editorial-display uppercase text-[clamp(3.2rem,7.4vw,6.8rem)] text-ink leading-[0.88]">
              LET&apos;S BUILD
            </h2>
            <p className="mt-1 sm:mt-2 font-expressive text-[clamp(2rem,4.4vw,3.85rem)] text-accent leading-[1.06]">
              something meaningful.
            </p>
          </div>

          <div
            data-contact-copy
            className="mt-7 sm:mt-8 space-y-4 max-w-xl text-[15px] sm:text-base text-muted leading-[1.72]"
          >
            <p className="text-ink/88">{PORTFOLIO_DATA.contact.availabilityNote}</p>
            <p>{PORTFOLIO_DATA.contact.closingNote}</p>
          </div>

          {/* Prominent typographic email + separate reliable copy control */}
          <div
            data-contact-email
            className="mt-10 sm:mt-12 pt-8 border-t border-hairline max-w-2xl"
          >
            <p className="text-[10px] uppercase tracking-[0.24em] text-accent font-medium mb-3">
              SEND ME AN EMAIL
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <a
                href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                className="font-sans text-[clamp(1.1rem,2.6vw,1.95rem)] font-medium tracking-[-0.02em] text-ink hover:text-accent transition-colors duration-200 underline underline-offset-[6px] decoration-hairline-strong hover:decoration-accent break-all sm:break-normal select-all focus-visible:outline-accent"
              >
                {PORTFOLIO_DATA.contact.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
                className={cn(
                  "self-start sm:self-auto inline-flex items-center justify-center gap-2 min-w-[126px] h-11 sm:h-9 px-3.5 rounded-full border text-xs font-medium tracking-wide transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-accent",
                  copyStatus === "copied"
                    ? "border-accent text-accent bg-accent/10"
                    : copyStatus === "failed"
                      ? "border-hairline-strong text-ink bg-card"
                      : "border-hairline hover:border-hairline-strong text-muted hover:text-ink bg-charcoal/50"
                )}
              >
                {copyStatus === "copied" ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : copyStatus === "failed" ? (
                  <>
                    <AlertCircle className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                    <span>Copy failed</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            <span role="status" aria-live="polite" className="sr-only">
              {copyStatus === "copied"
                ? "Email address copied to clipboard."
                : copyStatus === "failed"
                  ? "Could not copy automatically. Please copy the email address manually."
                  : ""}
            </span>
          </div>

          {/* Open editorial professional links (no generic rounded card grid) */}
          <nav
            aria-label="Professional links"
            className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <a
              data-contact-link
              href={PORTFOLIO_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-sm font-medium text-ink hover:text-accent transition-colors duration-200 border-b border-hairline hover:border-accent sm:pb-1 focus-visible:outline-accent"
            >
              <span>LinkedIn</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              data-contact-link
              href={PORTFOLIO_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-sm font-medium text-ink hover:text-accent transition-colors duration-200 border-b border-hairline hover:border-accent sm:pb-1 focus-visible:outline-accent"
            >
              <span>GitHub</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              data-contact-link
              href={PORTFOLIO_DATA.contact.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-sm font-medium text-ink hover:text-accent transition-colors duration-200 border-b border-hairline hover:border-accent sm:pb-1 focus-visible:outline-accent"
            >
              <span>View résumé</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </nav>
        </div>

        {/* Right visual area — unobstructed open-studio closing portrait (zero card/arch borders) */}
        <div
          data-contact-portrait
          className="lg:col-span-5 xl:col-span-4 relative flex justify-center lg:justify-end items-end self-end"
        >
          {/* Ambient diffused lavender rim glow strictly behind portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[-14%] top-[10%] bottom-[8%] rounded-full z-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 42%, rgba(180, 164, 213, 0.16) 0%, rgba(35, 33, 45, 0.24) 48%, transparent 74%)",
              filter: "blur(34px)",
            }}
          />

          <div
            ref={portraitWrapRef}
            className="relative z-[2] w-auto max-w-full h-[clamp(300px,46svh,420px)] sm:h-[clamp(360px,50svh,460px)] lg:h-[clamp(440px,62svh,580px)] aspect-[941/1671] flex flex-col items-center justify-end will-change-transform"
          >
            {/* Natural contact shadow beneath sneakers (y ≈ 97.1%) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[1.6%] left-1/2 -translate-x-1/2 w-[56%] h-6 rounded-[100%] z-0"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(6, 5, 10, 0.86) 0%, rgba(16, 16, 20, 0.4) 55%, transparent 100%)",
                filter: "blur(7px)",
              }}
            />

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/character-cutout-v6.webp"
              alt="Full-body portrait of Meghana N"
              width={941}
              height={1671}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="relative z-[1] w-full h-full object-contain object-bottom select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
