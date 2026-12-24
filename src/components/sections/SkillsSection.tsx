"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Code2,
  Database,
  Layout,
  Palette,
  Wrench,
  ArrowUpRight,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";
import { CINEMATIC_EASE, REVEAL_VIEWPORT } from "@/lib/motion";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  frontend: Layout,
  programming: Code2,
  backend: Database,
  design: Palette,
  tools: Wrench,
};

export function SkillsSection() {
  const [activeId, setActiveId] = useState<string>(
    PORTFOLIO_DATA.skillCategories[0].id
  );

  const activeCategory =
    PORTFOLIO_DATA.skillCategories.find((c) => c.id === activeId) ??
    PORTFOLIO_DATA.skillCategories[0];

  const ActiveIcon = CATEGORY_ICONS[activeCategory.id] ?? Code2;

  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="relative z-[20] w-full py-24 sm:py-32 lg:py-36 px-5 sm:px-8 lg:px-12"
    >
      <div
        aria-hidden="true"
        className="mx-auto max-w-[1440px] border-t border-ivory/10 mb-16 sm:mb-20"
      />

      <div className="mx-auto max-w-[1440px]">
        {/* Header weighted left so right-side CharacterStage anchors cleanly */}
        <div className="max-w-3xl">
          <SectionLabel index="02" label="Technical Skills" />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.7, ease: CINEMATIC_EASE }}
            className="mt-6 font-editorial-display text-[clamp(2.6rem,5.5vw,4.8rem)] uppercase text-ivory leading-[0.94]"
          >
            Tools built through{" "}
            <span className="font-expressive normal-case text-ivory/90 tracking-normal">
              real projects.
            </span>
          </motion.h2>

          <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed max-w-xl">
            Every skill below is verified from my resume or active public
            repositories — no arbitrary percentages or proficiency bars.
          </p>
        </div>

        {/* Main interactive showcase (constrained to ~70% width on desktop so character stays clear on right) */}
        <div className="mt-12 lg:max-w-[66%] xl:max-w-[68%]">
          {/* Category selector tabs */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex flex-wrap gap-2 mb-8"
          >
            {PORTFOLIO_DATA.skillCategories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id] ?? Code2;
              const isSelected = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  id={`tab-${cat.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${cat.id}`}
                  onClick={() => setActiveId(cat.id)}
                  className={cn(
                    "relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-[13px] font-medium tracking-wide transition-colors duration-250 cursor-pointer border",
                    isSelected
                      ? "text-ivory border-accent/60"
                      : "text-muted hover:text-ivory border-ivory/12 hover:border-ivory/25 bg-surface/60"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-oxblood/75 -z-10"
                    />
                  )}
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">{cat.label}</span>
                  <span className="sm:hidden">{cat.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Animated active category panel */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden">
            {/* Subtle corner crimson glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(140, 15, 26, 0.24) 0%, transparent 70%)",
                filter: "blur(24px)",
              }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                role="tabpanel"
                id={`panel-${activeCategory.id}`}
                aria-labelledby={`tab-${activeCategory.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.34, ease: CINEMATIC_EASE }}
                className="relative"
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-ivory/10">
                  <div className="flex items-start gap-4">
                    <div className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-oxblood/50 border border-accent/30 text-ivory shrink-0">
                      <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-accent">
                        Category {activeCategory.index}
                      </p>
                      <h3 className="mt-1 font-editorial-display text-3xl sm:text-4xl uppercase text-ivory tracking-tight">
                        {activeCategory.label}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-muted max-w-sm leading-relaxed">
                    {activeCategory.summary}
                  </p>
                </div>

                {/* Verified skill rows */}
                <ul className="divide-y divide-ivory/10 mt-2">
                  {activeCategory.items.map((skill, idx) => (
                    <motion.li
                      key={skill.name}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.32,
                        delay: idx * 0.05,
                        ease: CINEMATIC_EASE,
                      }}
                      className="group py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="text-[11px] font-medium tracking-[0.2em] text-subtle group-hover:text-accent transition-colors">
                          0{idx + 1}
                        </span>
                        <span className="text-xl sm:text-2xl font-medium tracking-tight text-ivory group-hover:translate-x-1 transition-transform duration-300">
                          {skill.name}
                        </span>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 pl-8 sm:pl-0">
                        <span className="text-xs sm:text-sm text-muted">
                          {skill.context}
                        </span>
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-[0.16em] font-medium border shrink-0",
                            skill.source === "resume"
                              ? "border-ivory/15 text-ivory/80 bg-ivory/[0.04]"
                              : "border-accent/35 text-accent bg-oxblood/25"
                          )}
                        >
                          {skill.source === "resume" ? "Resume" : "GitHub"}
                        </span>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Compact overview index across all categories */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
            <p>
              Showing {activeCategory.items.length} verified{" "}
              {activeCategory.items.length === 1 ? "entry" : "entries"} in{" "}
              <span className="text-ivory">{activeCategory.label}</span>
            </p>
            <a
              href={PORTFOLIO_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ivory/85 hover:text-accent transition-colors"
            >
              <span>Inspect source on GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
