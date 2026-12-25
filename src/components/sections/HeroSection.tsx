"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const ambientRef = useRef<HTMLDivElement>(null);
  const wordmarkParallaxRef = useRef<HTMLDivElement>(null);
  const wordmarkIntroRef = useRef<HTMLDivElement>(null);
  const copyScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const ambientEl = ambientRef.current;
    const wordmarkParallaxEl = wordmarkParallaxRef.current;
    const wordmarkIntroEl = wordmarkIntroRef.current;
    const copyScrollEl = copyScrollRef.current;
    if (!sectionEl || !wordmarkParallaxEl || !wordmarkIntroEl || !copyScrollEl) {
      return;
    }

    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Coordinated editorial entrance timeline using gsap.from() so content
      // stays readable in SSR/no-JS environments and never blocks interaction.
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (ambientEl) {
        tl.from(ambientEl, { opacity: 0.2, duration: 0.55 }, 0);
      }

      // Controlled clip-path reveal on oversized MEGHANA typography
      tl.from(
        wordmarkIntroEl,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          y: 28,
          duration: 0.85,
          ease: "power4.out",
          clearProps: "clipPath",
        },
        0.16
      )
        .from(
          "[data-hero-meta]",
          { opacity: 0, y: 8, duration: 0.45 },
          0.34
        )
        .from(
          "[data-hero-line]",
          {
            opacity: 0,
            y: 20,
            duration: 0.62,
            stagger: 0.1,
          },
          0.52
        )
        .from(
          "[data-hero-desc]",
          { opacity: 0, y: 14, duration: 0.58 },
          0.68
        )
        .from(
          "[data-hero-action]",
          { opacity: 0, y: 12, duration: 0.48, stagger: 0.08 },
          0.84
        );

      // Differential scroll-driven Hero -> About transition
      // Outer wrappers only so entrance transforms never conflict with ScrollTrigger.
      gsap.fromTo(
        wordmarkParallaxEl,
        { yPercent: 0, opacity: 1 },
        {
          yPercent: -24,
          opacity: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top top",
            end: "bottom top",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        }
      );

      gsap.fromTo(
        copyScrollEl,
        { yPercent: 0, opacity: 1 },
        {
          yPercent: -14,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top top",
            end: "75% top",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToTarget = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const offset = id === "projects" ? 0 : -24;
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset, duration: 1.08 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Introduction"
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-20 sm:pt-22 pb-7 sm:pb-8 lg:pb-9 px-5 sm:px-8 lg:px-12"
    >
      {/* Subtle layered charcoal-to-lavender ambient backdrop (separates dark blazer from #101014) */}
      <div
        ref={ambientRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 64% 52% at 50% 36%, rgba(180, 164, 213, 0.12) 0%, rgba(35, 33, 45, 0.42) 42%, rgba(16, 16, 20, 0) 78%)",
        }}
      />

      {/* Minimal location metadata (top-right, no repetitive name label) */}
      <div className="relative z-[20] mx-auto w-full max-w-[1440px] flex items-center justify-end text-[11px] uppercase tracking-[0.22em] text-muted">
        <span
          data-hero-meta
          className="inline-flex items-center gap-1.5"
        >
          <MapPin className="w-3 h-3 text-accent" aria-hidden="true" />
          {PORTFOLIO_DATA.identity.location}
        </span>
      </div>

      {/* Oversized MEGHANA editorial wordmark behind the central character (z-5) */}
      <div
        ref={wordmarkParallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[13svh] sm:top-[12svh] lg:top-[13svh] z-[5] flex items-center justify-center px-2 sm:px-4 select-none will-change-transform"
      >
        <div ref={wordmarkIntroRef}>
          <p
            className="font-editorial-display text-center uppercase tracking-[-0.025em] leading-[0.86]"
            style={{
              fontSize: "clamp(3.65rem, min(20.5vw, 31svh), 15rem)",
              background:
                "linear-gradient(180deg, #F3F0F7 0%, #F3F0F7 52%, rgba(180, 164, 213, 0.56) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {PORTFOLIO_DATA.identity.firstName}
          </p>
        </div>
      </div>

      {/* Mobile / Tablet dedicated in-flow portrait (< lg) */}
      <div className="relative z-[10] lg:hidden flex justify-center items-end mt-2 mb-2 sm:mb-0">
        <div
          className="relative flex justify-center"
          style={{
            height: "clamp(255px, 38svh, 450px)",
            aspectRatio: "941 / 1671",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -inset-x-10 rounded-full -z-10"
            style={{
              background:
                "radial-gradient(ellipse at 52% 38%, rgba(180, 164, 213, 0.16) 0%, rgba(35, 33, 45, 0.28) 46%, transparent 74%)",
              filter: "blur(30px)",
            }}
          />
          {/* Natural contact shadow beneath sneakers on mobile/tablet */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[1.8%] left-1/2 -translate-x-1/2 w-[56%] h-4 rounded-[100%] -z-10"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(6, 5, 10, 0.82) 0%, rgba(16, 16, 20, 0.36) 55%, transparent 100%)",
              filter: "blur(5px)",
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/character-cutout-v6.webp"
            alt="Portrait of Meghana N"
            width={941}
            height={1671}
            fetchPriority="high"
            className="w-full h-full object-contain object-bottom select-none"
          />
        </div>
      </div>

      {/* Lower editorial row: statement + bio + CTAs (left) and interactive scroll cue (right) */}
      <div
        ref={copyScrollRef}
        className="relative z-[20] mx-auto w-full max-w-[1440px] flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-4 lg:pt-0 will-change-transform"
      >
        <div className="max-w-lg lg:max-w-[26rem] xl:max-w-[28.5rem]">
          <p
            data-hero-meta
            className="text-[10.5px] sm:text-[11px] font-medium tracking-[0.16em] uppercase text-accent mb-3.5"
          >
            {PORTFOLIO_DATA.identity.heroIdentity}
          </p>

          <h1 className="text-[clamp(2rem,3.1vw,2.85rem)] tracking-[-0.025em] leading-[1.12]">
            <span
              data-hero-line
              className="block font-sans font-semibold text-ink"
            >
              Designed to feel.
            </span>
            <span
              data-hero-line
              className="block font-expressive text-accent mt-0.5"
            >
              Built to work.
            </span>
          </h1>

          <p
            data-hero-desc
            className="mt-3.5 text-sm sm:text-[15px] leading-[1.66] text-ink/82 max-w-[25.5rem] xl:max-w-[27rem]"
          >
            {PORTFOLIO_DATA.identity.heroDescription}
          </p>

          <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
            <a
              data-hero-action
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("projects");
              }}
              className="group inline-flex items-center justify-center gap-2 h-11 px-5 sm:px-6 rounded-full bg-accent hover:bg-accent-hover text-charcoal text-sm font-semibold tracking-[0.01em] transition-all duration-200 active:scale-[0.98]"
            >
              <span>Explore my work</span>
              <ArrowDown
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              data-hero-action
              href={PORTFOLIO_DATA.contact.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Meghana N's résumé (opens PDF)"
              className="group inline-flex items-center justify-center gap-2 h-11 px-5 sm:px-6 rounded-full border border-hairline hover:border-hairline-strong bg-surface/75 hover:bg-card/85 text-ink text-sm font-medium tracking-[0.01em] transition-all duration-200 active:scale-[0.98]"
            >
              <span>View résumé</span>
              <ArrowUpRight
                className="w-4 h-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Interactive minimal scroll indicator */}
        <button
          data-hero-action
          type="button"
          onClick={() => scrollToTarget("about")}
          aria-label="Scroll to explore About section"
          className="hidden lg:inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-muted hover:text-ink transition-colors duration-200 pb-2 cursor-pointer group"
        >
          <span>Scroll to explore</span>
          <ArrowDown
            className="w-3.5 h-3.5 text-accent transition-transform duration-200 group-hover:translate-y-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </section>
  );
}
