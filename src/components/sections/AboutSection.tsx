"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, PenTool, ShieldCheck } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const FOCUS_ICONS = {
  development: Code2,
  design: PenTool,
  security: ShieldCheck,
} as const;

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);

  const selectedProjectCount = String(PORTFOLIO_DATA.projects.length).padStart(
    2,
    "0"
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Stage A: Arrival — controlled mask reveal on decorative 01 and section heading
      gsap.from("[data-about-num]", {
        opacity: 0,
        y: 28,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from("[data-about-heading]", {
        clipPath: "inset(0% 0% 100% 0%)",
        y: 24,
        duration: 0.8,
        ease: "power4.out",
        clearProps: "clipPath",
        scrollTrigger: {
          trigger: "[data-about-heading]",
          start: "top 86%",
          once: true,
        },
      });

      // Stage B: Gentle vertical settle on section-bounded sticky portrait
      // Clear transform after entrance so native CSS sticky positioning stays pristine.
      if (portraitWrapRef.current) {
        gsap.from(portraitWrapRef.current, {
          opacity: 0,
          y: 24,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        });
      }

      // Stage C: Progressive paragraph-group reveal (never character-split)
      gsap.from("[data-about-para]", {
        opacity: 0,
        y: 18,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-about-bio]",
          start: "top 82%",
          once: true,
        },
      });

      // Stage D: Editorial academic highlights reveal (no counting from zero)
      gsap.from("[data-about-stat]", {
        opacity: 0,
        y: 16,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-about-stats]",
          start: "top 86%",
          once: true,
        },
      });

      // Stage E: Restrained staggered reveal for the three professional disciplines
      gsap.from("[data-about-discipline]", {
        opacity: 0,
        y: 20,
        duration: 0.62,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-about-disciplines]",
          start: "top 86%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="About Meghana N"
      className="relative z-[20] w-full bg-charcoal overflow-x-clip py-16 sm:py-22 lg:py-24 px-5 sm:px-8 lg:px-12"
    >
      {/* Clean top section divider */}
      <div
        aria-hidden="true"
        className="mx-auto max-w-[1440px] border-t border-hairline mb-10 sm:mb-14"
      />

      {/* Editorial 40 / 60 two-column composition (5 / 7 on 12-col desktop).
          `items-stretch` ensures the left column spans the full height of the right column
          so the sticky character travels naturally throughout the entire About section. */}
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        {/* Left visual column (~40%): MUST use `items-start` so the sticky child keeps
            its intrinsic portrait height instead of stretching to the full column height. */}
        <div className="lg:col-span-5 relative flex items-start justify-center">
          <div className="relative lg:sticky lg:top-[clamp(5.5rem,10svh,7.5rem)] lg:self-start w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[420px] flex flex-col items-center mx-auto">
            {/* Oversized decorative section number strictly behind character (z-0) */}
            <span
              data-about-num
              aria-hidden="true"
              className="pointer-events-none select-none font-editorial-display absolute -top-5 lg:-top-8 -left-2 lg:-left-6 text-[8rem] sm:text-[10rem] lg:text-[12.5rem] leading-none text-ink/[0.045] z-0"
            >
              01
            </span>

            {/* Soft diffused lavender ambient glow strictly behind the character (z-0) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[-18%] top-[6%] bottom-[8%] rounded-full z-0"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 42%, rgba(180, 164, 213, 0.16) 0%, rgba(35, 33, 45, 0.28) 46%, rgba(16, 16, 20, 0) 76%)",
                filter: "blur(36px)",
              }}
            />

            {/* Unobstructed full-body character container (no glass card, border, mask, or overlay) */}
            <div
              ref={portraitWrapRef}
              className="relative z-[2] mx-auto w-auto max-w-full h-[clamp(320px,54svh,440px)] sm:h-[clamp(380px,58svh,520px)] lg:h-[clamp(440px,74svh,680px)] aspect-[941/1671] flex flex-col items-center"
            >
              {/* Natural contact shadow directly beneath the sneaker soles (y ≈ 97.1%) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[1.8%] left-1/2 -translate-x-1/2 w-[54%] h-6 rounded-[100%] z-0"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(6, 5, 10, 0.88) 0%, rgba(16, 16, 20, 0.42) 55%, transparent 100%)",
                  filter: "blur(7px)",
                }}
              />

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/character-cutout-v6.webp"
                alt="Full-body portrait of Meghana N standing in a black blazer and trousers"
                width={941}
                height={1671}
                loading="lazy"
                className="relative z-[1] w-full h-full object-contain object-bottom select-none"
              />
            </div>
          </div>
        </div>

        {/* Right content column (~60%): balanced open editorial storytelling */}
        <div className="lg:col-span-7 relative z-[10] lg:pl-4 xl:pl-8">
          <SectionLabel index="01" label={PORTFOLIO_DATA.identity.aboutSectionLabel} />

          <h2
            data-about-heading
            className="mt-5 leading-[0.94]"
          >
            <span className="block font-editorial-display uppercase text-[clamp(2.8rem,5.6vw,4.9rem)] text-ink tracking-[-0.015em]">
              MORE THAN
            </span>
            <span className="block font-expressive text-[clamp(2.4rem,4.9vw,4.25rem)] text-accent mt-1">
              just code.
            </span>
          </h2>

          {/* Four-paragraph personal biography (open layout, no card wrapper) */}
          <div
            data-about-bio
            className="mt-7 sm:mt-8 space-y-4 max-w-[62ch]"
          >
            {PORTFOLIO_DATA.identity.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                data-about-para
                className={
                  idx === 0
                    ? "text-lg sm:text-[1.22rem] font-medium text-ink leading-[1.56] tracking-[-0.01em]"
                    : "text-[15px] sm:text-base text-muted leading-[1.68]"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Minimal editorial statistics row (derived project count, no zero-count animation) */}
          <div
            data-about-stats
            className="mt-9 sm:mt-10 py-6 sm:py-7 border-y border-hairline flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-12 max-w-xl"
          >
            <div data-about-stat className="flex flex-col">
              <span className="font-editorial-display text-[clamp(2.4rem,4.4vw,3.4rem)] text-ink leading-none tracking-[-0.01em]">
                {PORTFOLIO_DATA.education.cgpa}
              </span>
              <span className="mt-2 text-[11px] uppercase tracking-[0.22em] text-muted">
                Academic CGPA
              </span>
            </div>

            <div
              aria-hidden="true"
              className="hidden sm:block w-px h-12 bg-hairline-strong"
            />

            <div data-about-stat className="flex flex-col">
              <span className="font-editorial-display text-[clamp(2.4rem,4.4vw,3.4rem)] text-accent leading-none tracking-[-0.01em]">
                {selectedProjectCount}
              </span>
              <span className="mt-2 text-[11px] uppercase tracking-[0.22em] text-muted">
                Selected projects
              </span>
            </div>
          </div>

          {/* Three clearly defined professional focus disciplines (editorial hairline rows, no dashboard cards) */}
          <div
            data-about-disciplines
            className="mt-9 sm:mt-10 divide-y divide-hairline max-w-2xl"
          >
            {PORTFOLIO_DATA.identity.pillars.map((pillar) => {
              const Icon = FOCUS_ICONS[pillar.iconKey];
              return (
                <article
                  key={pillar.discipline}
                  data-about-discipline
                  className="group py-5 sm:py-6 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-4 flex items-center gap-2.5">
                    <span className="text-[11px] font-medium tracking-[0.22em] text-accent tabular-nums">
                      {pillar.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px w-4 bg-hairline-strong"
                    />
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
                      <Icon
                        className="w-3.5 h-3.5 text-accent shrink-0"
                        aria-hidden="true"
                      />
                      {pillar.discipline}
                    </span>
                  </div>

                  <div className="sm:col-span-8">
                    <h3 className="text-lg sm:text-[19px] font-semibold text-ink tracking-[-0.015em] group-hover:text-accent transition-colors duration-200">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-[15px] text-muted leading-[1.64]">
                      {pillar.detail}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
