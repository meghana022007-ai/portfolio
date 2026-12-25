"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TechLogo } from "@/components/ui/TechLogo";
import { cn } from "@/lib/cn";
import {
  CINEMATIC_EASE,
  prefersReducedMotion,
  SNAP_SPRING,
} from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Adaptive grid layout based on item count so no category leaves an awkward empty slot:
 * - 2 items: balanced 2-column row
 * - 3 items: balanced 3-column row
 * - 5 items: 6-column track (3 items on row 1, 2 wider balanced items on row 2)
 * - fallback: clean 2-column grid
 */
function getGridClass(count: number) {
  if (count === 2) return "grid-cols-1 sm:grid-cols-2";
  if (count === 3) return "grid-cols-1 sm:grid-cols-3";
  if (count === 5) return "grid-cols-1 sm:grid-cols-6";
  return "grid-cols-1 sm:grid-cols-2";
}

function getItemSpanClass(count: number, idx: number) {
  if (count === 5) {
    return idx < 3 ? "sm:col-span-2" : "sm:col-span-3";
  }
  return "";
}

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(
    PORTFOLIO_DATA.skillCategories[0].id
  );

  const categories = PORTFOLIO_DATA.skillCategories;
  const activeIndex = Math.max(
    0,
    categories.findIndex((c) => c.id === activeId)
  );
  const activeCategory = categories[activeIndex];
  const itemCount = activeCategory.items.length;

  const relatedProjects = activeCategory.relatedProjects
    .map((pid) => PORTFOLIO_DATA.projects.find((p) => p.id === pid))
    .filter((p): p is (typeof PORTFOLIO_DATA.projects)[number] => Boolean(p));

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

      tl.from("[data-skills-label]", { opacity: 0, y: 12, duration: 0.42 })
        .from(
          "[data-skills-heading]",
          {
            clipPath: "inset(0% 0% 100% 0%)",
            y: 22,
            duration: 0.7,
            ease: "power4.out",
            clearProps: "clipPath",
          },
          0.08
        )
        .from(
          "[data-skills-sub]",
          { opacity: 0, y: 14, duration: 0.48 },
          0.2
        )
        .from(
          "[data-skills-nav-item]",
          { opacity: 0, x: -12, duration: 0.4, stagger: 0.045 },
          0.26
        )
        .from(
          "[data-skills-panel]",
          { opacity: 0, y: 16, duration: 0.5 },
          0.32
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Accessible arrow / Home / End keyboard navigation
  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const total = categories.length;
    let nextIdx: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIdx = (idx + 1) % total;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + total) % total;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = total - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveId(categories[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-label="Technical Expertise"
      className="relative z-[20] w-full bg-surface py-18 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-12"
    >
      <div
        aria-hidden="true"
        className="mx-auto max-w-[1440px] border-t border-hairline mb-12 sm:mb-16"
      />

      <div className="mx-auto max-w-[1440px]">
        {/* Distinctive single-voice section heading (no repeated uppercase + lavender italic formula) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <div data-skills-label>
              <SectionLabel index="02" label="TECHNICAL EXPERTISE" />
            </div>

            <h2
              data-skills-heading
              className="mt-5 font-editorial-display uppercase text-[clamp(2.8rem,5.8vw,5.1rem)] text-ink leading-[0.92] tracking-[-0.01em]"
            >
              MY TECHNICAL TOOLKIT.
            </h2>
          </div>

          <p
            data-skills-sub
            className="lg:col-span-5 text-[15px] sm:text-base text-muted leading-[1.68] max-w-md lg:justify-self-end lg:pb-1.5"
          >
            The technologies behind my projects, experiments and digital
            experiences.
          </p>
        </div>

        {/* Asymmetric editorial exhibition: left index navigation (~33%) / right large-logo showcase (~67%) */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column: clean typographic index navigation (no bulky filled pill buttons) */}
          <div
            role="tablist"
            aria-label="Skill categories"
            aria-orientation="vertical"
            className="lg:col-span-4 flex lg:flex-col overflow-x-auto no-scrollbar gap-5 lg:gap-0 border-b lg:border-b-0 lg:border-t border-hairline -mx-5 px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
          >
            {categories.map((cat, idx) => {
              const isSelected = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  data-skills-nav-item
                  role="tab"
                  type="button"
                  id={`skill-tab-${cat.id}`}
                  aria-selected={isSelected}
                  aria-controls={`skill-panel-${cat.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveId(cat.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={cn(
                    "relative shrink-0 lg:shrink lg:w-full text-left flex items-center justify-between gap-4 min-h-[44px] py-3 lg:py-5 lg:border-b lg:border-hairline transition-colors duration-200 cursor-pointer group focus-visible:outline-accent",
                    isSelected
                      ? "text-ink"
                      : "text-muted hover:text-ink"
                  )}
                >
                  {/* Animated active indicator — underline on mobile, vertical rail on desktop */}
                  {isSelected && (
                    <>
                      <motion.span
                        layoutId="skills-desktop-rail"
                        transition={SNAP_SPRING}
                        aria-hidden="true"
                        className="hidden lg:block absolute -left-4 top-1/2 -translate-y-1/2 w-[2px] h-8 bg-accent rounded-full"
                      />
                      <motion.span
                        layoutId="skills-mobile-underline"
                        transition={SNAP_SPRING}
                        aria-hidden="true"
                        className="lg:hidden absolute left-0 right-0 bottom-0 h-[2px] bg-accent rounded-full"
                      />
                    </>
                  )}

                  <span className="flex items-baseline gap-3.5 lg:gap-4 min-w-0">
                    <span
                      className={cn(
                        "text-xs font-medium tracking-[0.14em] tabular-nums shrink-0 transition-colors",
                        isSelected
                          ? "text-accent"
                          : "text-subtle group-hover:text-accent/80"
                      )}
                    >
                      {cat.index}
                    </span>
                    <span
                      className={cn(
                        "text-[14px] lg:text-[17px] tracking-[-0.01em] whitespace-nowrap lg:whitespace-normal transition-colors",
                        isSelected ? "font-semibold" : "font-medium"
                      )}
                    >
                      <span className="lg:hidden">{cat.shortLabel}</span>
                      <span className="hidden lg:inline">{cat.label}</span>
                    </span>
                  </span>

                  <ArrowRight
                    className={cn(
                      "hidden lg:block w-4 h-4 shrink-0 transition-all duration-200",
                      isSelected
                        ? "text-accent translate-x-0 opacity-100"
                        : "text-subtle -translate-x-1 opacity-0 group-hover:opacity-65 group-hover:translate-x-0"
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right column: bold editorial heading + large bare SVG logo showcase + clean project links */}
          <div data-skills-panel className="lg:col-span-8 min-h-[380px] lg:min-h-[520px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeCategory.id}
                role="tabpanel"
                id={`skill-panel-${activeCategory.id}`}
                aria-labelledby={`skill-tab-${activeCategory.id}`}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{
                  duration: 0.26,
                  ease: CINEMATIC_EASE,
                }}
              >
                {/* Active category header */}
                <div className="pb-7 border-b border-hairline">
                  <div className="flex items-center gap-3 text-xs tracking-[0.14em] uppercase">
                    <span className="text-accent font-medium tabular-nums">
                      {activeCategory.index}
                    </span>
                    <span aria-hidden="true" className="h-px w-5 bg-hairline-strong" />
                    <span className="text-muted font-medium">
                      {activeCategory.label}
                    </span>
                  </div>
                  <h3 className="mt-3 font-sans text-[clamp(1.75rem,3vw,2.45rem)] font-semibold tracking-[-0.025em] text-ink leading-[1.12]">
                    {activeCategory.editorialHeading}
                  </h3>
                  <p className="mt-2.5 text-[15px] sm:text-base text-muted leading-[1.65] max-w-2xl">
                    {activeCategory.summary}
                  </p>
                </div>

                {/* Adaptive zero-orphan large-logo exhibition grid */}
                <div className={cn("mt-7 grid gap-4", getGridClass(itemCount))}>
                  {activeCategory.items.map((skill, idx) => (
                    <motion.div
                      key={skill.name}
                      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: reduceMotion ? 0 : idx * 0.04,
                        ease: CINEMATIC_EASE,
                      }}
                      className={cn(
                        "group min-w-0 flex flex-col justify-between gap-6 rounded-lg bg-charcoal/45 hover:bg-card/65 border border-hairline hover:border-hairline-strong p-5 sm:p-7 transition-colors duration-200",
                        getItemSpanClass(itemCount, idx)
                      )}
                    >
                      {/* Bare authentic brand SVG / capability icon (38–44px visual weight, no badge circle) */}
                      <div className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-start transition-transform duration-200 group-hover:scale-105 origin-left">
                        <TechLogo
                          iconKey={skill.iconKey}
                          className="w-10 h-10 sm:w-11 sm:h-11"
                        />
                      </div>

                      <div>
                        <h4 className="text-base sm:text-[18px] font-semibold text-ink tracking-[-0.015em] group-hover:text-accent transition-colors duration-200">
                          {skill.name}
                        </h4>
                        <p className="mt-2 text-sm text-muted leading-[1.6]">
                          {skill.context}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Clean editorial project links (no rounded pill badges) */}
                {relatedProjects.length > 0 && (
                  <div className="mt-9 pt-6 border-t border-hairline">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-subtle font-medium mb-4">
                      Applied in
                    </p>
                    <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                      {relatedProjects.map((project) => (
                        <Link
                          key={project.id}
                          href={`/projects/${project.id}`}
                          className="group inline-flex items-baseline gap-2.5 text-sm sm:text-[15px] font-medium text-ink hover:text-accent transition-colors duration-200 border-b border-hairline hover:border-accent pb-1 focus-visible:outline-accent"
                        >
                          <span className="text-[11px] text-accent tabular-nums">
                            {project.index}
                          </span>
                          <span>{project.title}</span>
                          <ArrowUpRight
                            className="w-3.5 h-3.5 text-accent self-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
