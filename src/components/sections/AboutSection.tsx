"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { WordReveal } from "@/components/ui/WordReveal";
import { CINEMATIC_EASE, REVEAL_VIEWPORT } from "@/lib/motion";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Meghana N"
      className="relative z-[20] w-full py-24 sm:py-32 lg:py-36 px-5 sm:px-8 lg:px-12"
    >
      <div
        aria-hidden="true"
        className="mx-auto max-w-[1440px] border-t border-hairline mb-16 sm:mb-20"
      />

      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
        {/* Left column: breathing frame for desktop CharacterStage + mobile portrait */}
        <div className="lg:col-span-5 relative flex flex-col items-center lg:items-start lg:min-h-[620px]">
          <span
            aria-hidden="true"
            className="hidden lg:block font-editorial-display text-[13rem] xl:text-[16rem] leading-none text-ink/[0.035] select-none -mt-6"
          >
            01
          </span>

          {/* Mobile / Tablet dedicated portrait band */}
          <div className="lg:hidden relative flex justify-center w-full max-w-[290px] sm:max-w-[330px] mx-auto">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 top-8 rounded-full -z-10"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 45%, rgba(169, 155, 203, 0.14) 0%, rgba(41, 37, 54, 0.24) 48%, transparent 74%)",
                filter: "blur(26px)",
              }}
            />
            <motion.img
              src="/character-cutout-v5.webp"
              alt="Full-body portrait of Meghana N"
              width={941}
              height={1671}
              loading="lazy"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
              className="w-full h-auto max-h-[460px] object-contain"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, #000 84%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, #000 84%, transparent 100%)",
              }}
            />
          </div>
        </div>

        {/* Right column: editorial biography */}
        <div className="lg:col-span-7 relative lg:bg-surface/65 lg:backdrop-blur-[8px] lg:rounded-3xl lg:p-10 xl:p-12 lg:border lg:border-hairline">
          <SectionLabel index="01" label="About" />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.7, ease: CINEMATIC_EASE }}
            className="mt-6 font-editorial-display text-[clamp(2.5rem,5.4vw,4.6rem)] uppercase text-ink leading-[0.94]"
          >
            Get to{" "}
            <span className="font-expressive normal-case text-accent tracking-normal">
              know me.
            </span>
          </motion.h2>

          <div className="mt-8 sm:mt-10 space-y-6">
            <WordReveal
              text={PORTFOLIO_DATA.identity.aboutPrimary}
              highlightWords={["development,", "design", "cybersecurity."]}
              className="text-lg sm:text-xl lg:text-[1.4rem] font-normal text-ink/95 leading-[1.52]"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.65, delay: 0.1, ease: CINEMATIC_EASE }}
              className="text-[15px] sm:text-base text-muted leading-relaxed max-w-2xl"
            >
              {PORTFOLIO_DATA.identity.aboutSecondary}
            </motion.p>
          </div>

          {/* Education highlight strip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.65, delay: 0.12, ease: CINEMATIC_EASE }}
            className="mt-10 pt-7 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 inline-flex items-center justify-center w-9 h-9 rounded-full bg-card border border-accent/25 text-accent shrink-0">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-medium text-ink">
                  {PORTFOLIO_DATA.education.institution}
                </p>
                <p className="text-xs text-muted mt-0.5">
                  {PORTFOLIO_DATA.education.degree} &middot;{" "}
                  {PORTFOLIO_DATA.education.period}
                </p>
              </div>
            </div>

            <div className="sm:text-right pl-12 sm:pl-0">
              <p className="font-editorial-display text-3xl text-ink tracking-tight leading-none">
                {PORTFOLIO_DATA.education.cgpa}
              </p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-muted mt-1">
                CGPA
              </p>
            </div>
          </motion.div>

          {/* Focus areas */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-8 border-t border-hairline">
            {PORTFOLIO_DATA.identity.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: CINEMATIC_EASE,
                }}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[10px] font-medium tracking-[0.22em] text-accent">
                    0{idx + 1}
                  </span>
                  <h3 className="text-sm font-semibold text-ink tracking-wide">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  {pillar.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
