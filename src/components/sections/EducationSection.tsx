"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA, type RecognitionItem } from "@/data/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CertificateModal } from "@/components/sections/CertificateModal";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCredential, setSelectedCredential] =
    useState<RecognitionItem | null>(null);

  const edu = PORTFOLIO_DATA.education;
  const recognition: readonly RecognitionItem[] = PORTFOLIO_DATA.recognition;
  const certification = recognition.filter(
    (item) => item.type === "Certification"
  );
  const volunteering = recognition.filter(
    (item) => item.type === "Volunteering"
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

      tl.from("[data-edu-label]", { opacity: 0, y: 12, duration: 0.45 })
        .from(
          "[data-edu-heading]",
          {
            clipPath: "inset(0% 0% 100% 0%)",
            y: 22,
            duration: 0.72,
            ease: "power4.out",
            clearProps: "clipPath",
          },
          0.08
        )
        .from("[data-edu-info]", { opacity: 0, y: 16, duration: 0.55 }, 0.22)
        .from(
          "[data-edu-cgpa]",
          {
            clipPath: "inset(0% 0% 100% 0%)",
            y: 24,
            duration: 0.7,
            ease: "power4.out",
            clearProps: "clipPath",
          },
          0.26
        )
        .from(
          "[data-cred-heading]",
          { opacity: 0, y: 14, duration: 0.5 },
          0.38
        )
        .from(
          "[data-cred-row]",
          {
            opacity: 0,
            y: 16,
            duration: 0.5,
            stagger: 0.08,
          },
          0.46
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="education"
      aria-label="Academic Foundation and Credentials"
      className="relative z-[20] w-full bg-charcoal py-14 sm:py-18 lg:py-20 px-5 sm:px-8 lg:px-12"
    >
      <div
        aria-hidden="true"
        className="mx-auto max-w-[1440px] border-t border-hairline mb-10 sm:mb-12"
      />

      <div className="mx-auto max-w-[1440px]">
        {/* Section header */}
        <div className="mb-9 sm:mb-11">
          <div data-edu-label>
            <SectionLabel index="05" label="ACADEMIC FOUNDATION" />
          </div>

          <div
            data-edu-heading
            className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1"
          >
            <h2 className="font-editorial-display uppercase text-[clamp(2.6rem,5.4vw,4.75rem)] text-ink leading-[0.92]">
              BUILT ON
            </h2>
            <span className="font-expressive text-[clamp(1.7rem,3.2vw,2.65rem)] text-accent leading-[1.08]">
              curiosity.
            </span>
          </div>
        </div>

        {/* Balanced academic composition — strong typography, no generic cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end pb-10 sm:pb-12 border-b border-hairline">
          <div data-edu-info className="lg:col-span-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
              {edu.period} &middot; {edu.location}
            </p>

            <h3 className="mt-3 font-editorial-display uppercase text-[clamp(2rem,4vw,3.4rem)] text-ink leading-[0.94]">
              {edu.institution}
            </h3>

            <p className="mt-3 font-sans text-lg sm:text-xl font-medium text-ink/92">
              {edu.degree}
              <span className="text-subtle font-normal"> &mdash; </span>
              <span className="text-muted font-normal">{edu.specialization}</span>
            </p>

            <p className="mt-5 text-sm sm:text-[15px] text-muted leading-[1.72] max-w-2xl">
              {edu.description}
            </p>
          </div>

          {/* Static editorial CGPA emphasis (never animated from zero) */}
          <div
            data-edu-cgpa
            className="lg:col-span-4 lg:pl-10 lg:border-l lg:border-hairline flex flex-col lg:items-end lg:text-right"
          >
            <p className="font-editorial-display text-[clamp(3.2rem,6vw,5.25rem)] text-accent leading-[0.88] tracking-[-0.01em] tabular-nums">
              {edu.cgpa}
            </p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.24em] text-muted font-medium">
              Academic CGPA
            </p>
          </div>
        </div>

        {/* BEYOND THE CLASSROOM — Certifications & Volunteering */}
        <div className="pt-10 sm:pt-12">
          <div data-cred-heading className="mb-7 sm:mb-8">
            <p className="text-[11px] uppercase tracking-[0.24em] text-accent font-medium">
              BEYOND THE CLASSROOM
            </p>
            <h3 className="mt-2 font-expressive text-[clamp(1.7rem,3vw,2.35rem)] text-ink leading-[1.15]">
              Learning &amp; recognition
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
            {/* Certifications */}
            <div className="lg:col-span-6">
              <div className="border-t border-hairline divide-y divide-hairline">
                {certification.map((item) => (
                  <article
                    key={item.id}
                    data-cred-row
                    className="py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-accent font-medium">
                        {item.categoryLabel}
                      </p>
                      <h4 className="mt-2 font-sans text-lg sm:text-xl font-semibold text-ink tracking-tight leading-snug">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm text-ink/85">{item.issuer}</p>
                      <p className="mt-1 text-xs sm:text-sm text-muted tabular-nums">
                        {item.detail}
                      </p>
                    </div>

                    {/* Omit credential viewer action gracefully when no verified asset exists */}
                    {item.certificateUrl && (
                      <button
                        type="button"
                        onClick={() => setSelectedCredential(item)}
                        className="group inline-flex items-center gap-1.5 h-9 px-4 rounded-full border border-hairline hover:border-hairline-strong bg-surface text-xs font-medium text-ink hover:text-accent transition-colors shrink-0 cursor-pointer focus-visible:outline-accent"
                      >
                        <span>View Certificate</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </article>
                ))}
              </div>
            </div>

            {/* Volunteering & Community Involvement */}
            <div className="lg:col-span-6">
              <div className="border-t border-hairline divide-y divide-hairline">
                {volunteering.map((item) => (
                  <article key={item.id} data-cred-row className="py-6">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-accent font-medium">
                      {item.categoryLabel}
                    </p>
                    <h4 className="mt-2 font-sans text-lg sm:text-xl font-semibold text-ink tracking-tight leading-snug">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm text-muted leading-[1.68]">
                      {item.detail}
                    </p>
                    {item.contribution && (
                      <p className="mt-2.5 text-xs sm:text-sm text-ink/90 font-medium">
                        {item.contribution}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <CertificateModal
        item={selectedCredential}
        onClose={() => setSelectedCredential(null)}
      />
    </section>
  );
}
