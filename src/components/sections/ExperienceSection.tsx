"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import {
  PORTFOLIO_DATA,
  type ExperienceItem,
  type ExperienceStatus,
} from "@/data/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";
import {
  CINEMATIC_EASE,
  MOTION_DURATION,
  prefersReducedMotion,
} from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const STATUS_DOT: Record<ExperienceStatus, string> = {
  upcoming: "border border-hairline-strong bg-charcoal",
  ongoing: "bg-accent ring-4 ring-accent/20",
  completed: "bg-subtle/75",
};

const STATUS_TEXT: Record<ExperienceStatus, string> = {
  upcoming: "text-subtle",
  ongoing: "text-accent font-semibold",
  completed: "text-ink/85",
};

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedId, setExpandedId] = useState<string>(
    PORTFOLIO_DATA.experience[0].id
  );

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

      tl.from("[data-exp-label]", { opacity: 0, y: 12, duration: 0.45 })
        .from(
          "[data-exp-heading]",
          {
            clipPath: "inset(0% 0% 100% 0%)",
            y: 22,
            duration: 0.72,
            ease: "power4.out",
            clearProps: "clipPath",
          },
          0.08
        )
        .from("[data-exp-sub]", { opacity: 0, y: 14, duration: 0.48 }, 0.22)
        .from(
          "[data-exp-rail]",
          {
            scaleY: 0,
            transformOrigin: "top center",
            duration: 0.75,
            ease: "power3.out",
          },
          0.26
        )
        .from(
          "[data-exp-row]",
          {
            opacity: 0,
            y: 16,
            duration: 0.5,
            stagger: 0.08,
          },
          0.32
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-label="Professional Journey"
      className="relative z-[20] w-full bg-surface py-20 sm:py-24 lg:py-28 px-5 sm:px-8 lg:px-12"
    >
      <div
        aria-hidden="true"
        className="mx-auto max-w-[1440px] border-t border-hairline mb-14 sm:mb-16"
      />

      <div className="mx-auto max-w-[1440px]">
        {/* Editorial header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-14 sm:mb-16">
          <div className="lg:col-span-7">
            <div data-exp-label>
              <SectionLabel index="04" label="PROFESSIONAL JOURNEY" />
            </div>

            <h2
              data-exp-heading
              className="mt-5 font-editorial-display uppercase text-[clamp(2.6rem,5.4vw,4.75rem)] text-ink leading-[0.92]"
            >
              LEARNING BY DOING.
            </h2>

            <p
              data-exp-sub
              className="mt-2 font-expressive text-[clamp(1.55rem,3vw,2.4rem)] text-accent leading-[1.15]"
            >
              Growing through experience.
            </p>
          </div>

          <p
            data-exp-sub
            className="lg:col-span-5 text-sm sm:text-[15px] text-muted leading-[1.68] max-w-md lg:justify-self-end lg:pb-1"
          >
            Building practical experience across design, development and
            application security through professional opportunities, internships
            and continuous technical learning.
          </p>
        </div>

        {/* Open editorial accordion timeline (no generic résumé cards, no redundant filters) */}
        <div className="relative">
          {/* Restrained vertical timeline rail */}
          <div
            data-exp-rail
            aria-hidden="true"
            className="hidden md:block absolute left-[24.5%] top-0 bottom-0 w-px bg-hairline-strong"
          />
          <div
            data-exp-rail
            aria-hidden="true"
            className="md:hidden absolute left-[5px] top-3 bottom-3 w-px bg-hairline-strong"
          />

          <div className="border-t border-hairline">
            {PORTFOLIO_DATA.experience.map((item: ExperienceItem, idx: number) => {
              const isOpen = expandedId === item.id;
              const panelId = `exp-panel-${item.id}`;
              const triggerId = `exp-trigger-${item.id}`;
              const order = String(idx + 1).padStart(2, "0");

              return (
                <article
                  key={item.id}
                  data-exp-row
                  className={cn(
                    "relative border-b border-hairline transition-colors duration-300",
                    isOpen && "bg-charcoal/28"
                  )}
                >
                  {/* Timeline marker dots */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "hidden md:block absolute left-[24.5%] top-[34px] -translate-x-1/2 w-[9px] h-[9px] rounded-full transition-all duration-300",
                      STATUS_DOT[item.status],
                      isOpen && item.status !== "ongoing" && "border-accent bg-accent"
                    )}
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "md:hidden absolute left-[1px] top-[34px] w-[9px] h-[9px] rounded-full transition-all duration-300",
                      STATUS_DOT[item.status],
                      isOpen && item.status !== "ongoing" && "border-accent bg-accent"
                    )}
                  />

                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setExpandedId(isOpen ? "" : item.id)}
                    className="w-full text-left py-7 sm:py-8 pl-7 md:pl-0 pr-1 sm:pr-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start cursor-pointer group focus-visible:outline-accent"
                  >
                    {/* Date & explicit status column */}
                    <div className="md:col-span-3 md:pr-8 flex flex-col gap-1.5">
                      <span className="text-xs sm:text-[13px] font-medium text-ink tabular-nums tracking-[0.02em]">
                        {item.duration}
                      </span>
                      <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.2em]">
                        <span className={cn("font-medium", STATUS_TEXT[item.status])}>
                          {item.statusLabel}
                        </span>
                        {item.employmentType && (
                          <>
                            <span aria-hidden="true" className="text-subtle">
                              &middot;
                            </span>
                            <span className="text-subtle">{item.employmentType}</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Role & clean typographic organization branding */}
                    <div className="md:col-span-8 md:pl-6 min-w-0">
                      <div className="flex items-center gap-3">
                        {item.logo && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={item.logo}
                            alt={`${item.organization} logo`}
                            className="w-6 h-6 object-contain shrink-0"
                          />
                        )}
                        <span className="text-[11px] uppercase tracking-[0.2em] text-subtle tabular-nums">
                          {order}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-px w-4 bg-hairline-strong"
                        />
                        <span
                          className={cn(
                            "text-sm sm:text-[15px] font-medium tracking-[0.01em] transition-colors",
                            isOpen
                              ? "text-accent"
                              : "text-muted group-hover:text-ink"
                          )}
                        >
                          {item.organization}
                        </span>
                      </div>

                      <h3 className="mt-2 font-sans text-xl sm:text-2xl lg:text-[26px] font-semibold text-ink tracking-[-0.02em] leading-snug">
                        {item.role}
                      </h3>
                    </div>

                    {/* Minimal expand / collapse control */}
                    <div className="hidden md:flex md:col-span-1 justify-end pt-1">
                      <span
                        className={cn(
                          "inline-flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-300",
                          isOpen
                            ? "border-accent text-accent rotate-45"
                            : "border-hairline text-muted group-hover:border-hairline-strong group-hover:text-ink"
                        )}
                        aria-hidden="true"
                      >
                        <Plus className="w-4 h-4" />
                      </span>
                    </div>
                  </button>

                  {/* Smooth accessible accordion panel */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: MOTION_DURATION.component,
                          ease: CINEMATIC_EASE,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pl-7 md:pl-0 pr-1 sm:pr-4 pb-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
                          <div className="hidden md:block md:col-span-3" />
                          <div className="md:col-span-8 md:pl-6 max-w-2xl">
                            <p className="text-sm sm:text-[15px] text-ink/88 leading-[1.72]">
                              {item.description}
                            </p>

                            {item.responsibilities.length > 0 && (
                              <ul className="mt-4 space-y-2">
                                {item.responsibilities.map((point) => (
                                  <li
                                    key={point}
                                    className="flex items-start gap-3 text-xs sm:text-sm text-muted leading-relaxed"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-2 w-1 h-1 rounded-full bg-accent shrink-0"
                                    />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            )}

                            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                              <div className="flex flex-wrap gap-2">
                                {item.skills.map((skill) => (
                                  <span
                                    key={skill}
                                    className="text-[11px] uppercase tracking-[0.16em] text-subtle border-b border-hairline-strong pb-0.5"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>

                              {item.organizationUrl && (
                                <a
                                  href={item.organizationUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-accent-hover transition-colors"
                                >
                                  <span>Visit organization</span>
                                  <ArrowUpRight
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
