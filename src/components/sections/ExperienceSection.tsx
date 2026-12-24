"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Calendar } from "lucide-react";
import {
  PORTFOLIO_DATA,
  type ExperienceItem,
  type ExperienceStatus,
} from "@/data/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";
import { CINEMATIC_EASE, REVEAL_VIEWPORT } from "@/lib/motion";

const FILTERS: Array<{ id: "all" | ExperienceStatus; label: string }> = [
  { id: "all", label: "All Roles" },
  { id: "upcoming", label: "Upcoming" },
  { id: "ongoing", label: "Ongoing" },
  { id: "completed", label: "Completed" },
];

const STATUS_STYLES: Record<
  ExperienceStatus,
  { badge: string; dot: string }
> = {
  upcoming: {
    badge: "border-ivory/20 bg-ivory/[0.05] text-ivory/85 border-dashed",
    dot: "bg-ivory/75 ring-ivory/20",
  },
  ongoing: {
    badge: "border-accent/45 bg-oxblood/55 text-ivory",
    dot: "bg-accent ring-accent/35",
  },
  completed: {
    badge: "border-ivory/12 bg-surface text-muted",
    dot: "bg-muted ring-ivory/10",
  },
};

export function ExperienceSection() {
  const [filter, setFilter] = useState<"all" | ExperienceStatus>("all");
  const [expandedId, setExpandedId] = useState<string>(
    PORTFOLIO_DATA.experience[0].id
  );

  const visibleEntries =
    filter === "all"
      ? PORTFOLIO_DATA.experience
      : PORTFOLIO_DATA.experience.filter((item) => item.status === filter);

  return (
    <section
      id="experience"
      aria-label="Experience Timeline"
      className="relative z-[20] w-full py-24 sm:py-32 lg:py-36 px-5 sm:px-8 lg:px-12 bg-obsidian"
    >
      <div
        aria-hidden="true"
        className="mx-auto max-w-[1440px] border-t border-ivory/10 mb-16 sm:mb-20"
      />

      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
        {/* Left editorial header */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <SectionLabel index="04" label="Experience" />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.7, ease: CINEMATIC_EASE }}
            className="mt-6 font-editorial-display text-[clamp(2.5rem,4.6vw,4.1rem)] uppercase text-ivory leading-[0.94]"
          >
            Path in{" "}
            <span className="font-expressive normal-case text-accent tracking-normal">
              motion.
            </span>
          </motion.h2>

          <p className="mt-4 text-sm text-muted leading-relaxed max-w-sm">
            Timeline accurately reflects role status relative to December 2026 —
            distinguishing upcoming, ongoing, and completed internships from my
            resume.
          </p>

          {/* Filter pills */}
          <div
            role="group"
            aria-label="Filter experience by status"
            className="mt-8 flex flex-wrap gap-2"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide border transition-colors cursor-pointer",
                    active
                      ? "text-ivory border-accent/60"
                      : "text-muted hover:text-ivory border-ivory/12 hover:border-ivory/25"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="exp-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-oxblood/70 -z-10"
                    />
                  )}
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right vertical timeline */}
        <div className="lg:col-span-8 relative">
          {/* Vertical hairline rail */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] top-3 bottom-3 w-px bg-gradient-to-b from-accent/60 via-ivory/18 to-transparent"
          />

          <div className="flex flex-col gap-5">
            <AnimatePresence mode="popLayout">
              {visibleEntries.map((item: ExperienceItem) => {
                const isOpen = expandedId === item.id;
                const styles = STATUS_STYLES[item.status];
                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
                    className="relative pl-10"
                  >
                    {/* Node dot */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute left-[5px] top-7 w-[13px] h-[13px] rounded-full ring-4 transition-transform duration-300",
                        styles.dot,
                        isOpen && "scale-110"
                      )}
                    />

                    <div
                      className={cn(
                        "rounded-2xl border transition-colors duration-300 overflow-hidden",
                        isOpen
                          ? "bg-surface-elevated/90 border-ivory/20"
                          : "bg-surface/55 border-ivory/10 hover:border-ivory/20"
                      )}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isOpen ? "" : item.id)
                        }
                        aria-expanded={isOpen}
                        className="w-full text-left p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5 mb-2">
                            <span
                              className={cn(
                                "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-[0.18em] font-medium border",
                                styles.badge
                              )}
                            >
                              {item.status === "ongoing" && (
                                <span
                                  aria-hidden="true"
                                  className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"
                                />
                              )}
                              {item.statusLabel}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                              <Calendar className="w-3 h-3 text-accent/80" aria-hidden="true" />
                              {item.duration}
                            </span>
                          </div>

                          <h3 className="text-xl sm:text-2xl font-semibold text-ivory tracking-tight">
                            {item.organization}
                          </h3>
                          <p className="text-sm text-ivory/80 mt-0.5">
                            {item.role}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
                          <span className="hidden md:inline-block text-[11px] uppercase tracking-[0.18em] text-subtle">
                            {item.focus}
                          </span>
                          <ChevronDown
                            className={cn(
                              "w-4 h-4 text-muted transition-transform duration-300",
                              isOpen && "rotate-180 text-accent"
                            )}
                            aria-hidden="true"
                          />
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.32, ease: CINEMATIC_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 sm:px-7 pb-6 pt-0 border-t border-ivory/[0.08]">
                              <p className="pt-4 text-sm text-muted leading-relaxed">
                                {item.note}
                              </p>
                              <div className="mt-4 flex flex-wrap gap-2">
                                {item.skills.map((skill) => (
                                  <span
                                    key={skill}
                                    className="px-3 py-1 rounded-full text-[11px] font-medium bg-ivory/[0.05] border border-ivory/12 text-ivory/85"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
