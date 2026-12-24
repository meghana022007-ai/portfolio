"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, HeartHandshake } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CINEMATIC_EASE, REVEAL_VIEWPORT } from "@/lib/motion";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-label="Education and credentials"
      className="relative z-[20] w-full py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-charcoal"
    >
      <div
        aria-hidden="true"
        className="mx-auto max-w-[1440px] border-t border-hairline mb-16 sm:mb-20"
      />

      <div className="mx-auto max-w-[1440px]">
        <SectionLabel index="05" label="Education" />

        <div className="mt-5 mb-12">
          <h2 className="font-editorial-display text-[clamp(2.3rem,4.4vw,3.8rem)] uppercase text-ink leading-[0.94]">
            Education &amp;{" "}
            <span className="font-expressive normal-case text-accent tracking-normal">
              credentials.
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted max-w-lg">
            My academic foundation and continuous learning journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Primary Education block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.7, ease: CINEMATIC_EASE }}
            className="lg:col-span-7 pb-8 lg:pb-0 lg:pr-10 border-b lg:border-b-0 lg:border-r border-hairline"
          >
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-accent mb-4">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>Undergraduate Degree</span>
            </div>

            <h3 className="font-editorial-display text-[clamp(2rem,4vw,3.3rem)] uppercase text-ink leading-[0.95]">
              {PORTFOLIO_DATA.education.institution}
            </h3>

            <p className="mt-3 font-expressive text-xl sm:text-2xl text-ink/90">
              {PORTFOLIO_DATA.education.degree}
            </p>

            <div className="mt-7 flex flex-wrap items-baseline gap-x-10 gap-y-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-subtle">
                  Timeline
                </p>
                <p className="mt-1 text-lg font-medium text-ink">
                  {PORTFOLIO_DATA.education.period}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-subtle">
                  CGPA
                </p>
                <p className="mt-1 font-editorial-display text-3xl text-ink leading-none">
                  {PORTFOLIO_DATA.education.cgpa}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-subtle">
                  Location
                </p>
                <p className="mt-1 text-lg font-medium text-ink">
                  {PORTFOLIO_DATA.education.location}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Certifications & Volunteering */}
          <div className="lg:col-span-5 divide-y divide-hairline">
            {PORTFOLIO_DATA.recognition.map((item, idx) => {
              const Icon =
                item.type === "Certification" ? Award : HeartHandshake;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={REVEAL_VIEWPORT}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: CINEMATIC_EASE,
                  }}
                  className="py-6 first:pt-0 last:pb-0 flex items-start gap-4"
                >
                  <div className="mt-0.5 inline-flex items-center justify-center w-9 h-9 rounded-full bg-card border border-accent/25 text-accent shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-accent">
                      {item.type} &middot; {item.issuer}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-ink tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
