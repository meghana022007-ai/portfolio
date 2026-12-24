"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Globe, Layers } from "lucide-react";
import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";
import { CINEMATIC_EASE, prefersReducedMotion, REVEAL_VIEWPORT } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

function ProjectPlate({ project }: { project: ProjectItem }) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-ivory/12 min-h-[260px] sm:min-h-[320px] lg:min-h-[420px] p-6 sm:p-8 flex flex-col justify-between group"
      style={{
        background: `radial-gradient(circle at 78% 24%, ${project.accentHue}66 0%, #14080B 50%, #070405 100%)`,
      }}
    >
      {/* Subtle architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(237,230,223,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,230,223,0.45) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      {/* Top row: plate stamp & category */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-ivory/80">
          <Layers className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
          {project.plateLabel}
        </span>
        <span className="px-2.5 py-1 rounded-full text-[10px] uppercase tracking-[0.18em] border border-ivory/15 text-muted bg-obsidian/50 backdrop-blur-sm">
          Typographic Plate
        </span>
      </div>

      {/* Oversized cropped editorial project number + keyword composition */}
      <div className="relative z-10 my-6 select-none">
        <p
          aria-hidden="true"
          className="font-editorial-display leading-[0.82] tracking-[-0.04em] text-ivory/95 transition-transform duration-500 ease-out group-hover:scale-[1.03] origin-left"
          style={{ fontSize: "clamp(5.4rem, 11vw, 9.6rem)" }}
        >
          {project.index}
        </p>
        <p className="mt-3 font-expressive text-xl sm:text-2xl lg:text-3xl text-ivory/90 leading-snug">
          {project.title}
        </p>
        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ivory/65">
          {project.subtitle}
        </p>
      </div>

      {/* Bottom keywords + honest visual note */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-ivory/12">
        <div className="flex flex-wrap gap-1.5">
          {project.plateKeywords.map((kw) => (
            <span
              key={kw}
              className="text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 rounded bg-ivory/[0.06] text-ivory/80"
            >
              {kw}
            </span>
          ))}
        </div>
        <span className="text-[10px] text-muted tracking-wide">
          Screenshot pending
        </span>
      </div>
    </div>
  );
}

function ProjectCardContent({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  return (
    <article
      className={cn(
        "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch glass-panel rounded-3xl p-5 sm:p-7 lg:p-9 h-full",
        compact && "lg:p-8"
      )}
    >
      {/* Editorial Typographic Plate */}
      <div className="lg:col-span-5">
        <ProjectPlate project={project} />
      </div>

      {/* Narrative Details */}
      <div className="lg:col-span-7 flex flex-col justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em]">
              <span className="text-accent font-medium">{project.index}</span>
              <span aria-hidden="true" className="h-px w-5 bg-ivory/25" />
              <span className="text-muted">{project.category}</span>
            </div>
            {project.tag && (
              <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.18em] bg-oxblood/65 border border-accent/40 text-ivory font-medium">
                {project.tag}
              </span>
            )}
          </div>

          <h3 className="mt-4 font-editorial-display text-[clamp(2.2rem,3.6vw,3.4rem)] uppercase text-ivory leading-[0.94]">
            {project.title}
          </h3>

          <p className="mt-3 text-[15px] sm:text-base text-ivory/90 leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Problem / Solution / Contribution */}
          <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-ivory/10">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.22em] text-accent font-medium mb-1">
                Problem Addressed
              </dt>
              <dd className="text-xs sm:text-[13px] text-muted leading-relaxed">
                {project.problem}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.22em] text-accent font-medium mb-1">
                Solution Developed
              </dt>
              <dd className="text-xs sm:text-[13px] text-muted leading-relaxed">
                {project.solution}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[10px] uppercase tracking-[0.22em] text-ivory/75 font-medium mb-1">
                Personal Contribution
              </dt>
              <dd className="text-xs sm:text-[13px] text-ivory/85 leading-relaxed">
                {project.contribution}
              </dd>
            </div>
          </dl>
        </div>

        {/* Stack + Verified Links */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-5 border-t border-ivory/10">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-subtle mb-2">
              Technology Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-ivory/[0.06] border border-ivory/12 text-ivory"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-2 shrink-0">
            <div className="flex flex-wrap gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-crimson hover:bg-accent text-ivory text-xs font-medium tracking-wide transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Live Site</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-ivory/22 hover:border-ivory/50 text-ivory text-xs font-medium tracking-wide hover:bg-ivory/8 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {!project.liveUrl && !project.repoUrl && (
                <span className="inline-flex items-center px-3.5 py-2 rounded-full border border-dashed border-ivory/18 text-[11px] text-muted">
                  Public link pending
                </span>
              )}
            </div>
            <p className="text-[10px] text-subtle sm:text-right max-w-[260px]">
              {project.linkNote}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (prefersReducedMotion()) return;
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      const bar = progressBarRef.current;
      if (!wrapper || !track) return;

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: () => `+=${Math.max(getScrollAmount(), 400)}`,
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const total = PORTFOLIO_DATA.projects.length;
            const idx = Math.min(total - 1, Math.floor(self.progress * total));
            setActiveIndex(idx);
            if (bar) {
              bar.style.transform = `scaleX(${Math.max(0.06, self.progress)})`;
            }
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="projects"
      aria-label="Featured Projects"
      className="relative z-[20] w-full bg-obsidian"
    >
      {/* Desktop: Cinematic horizontal ScrollTrigger showcase */}
      <div
        ref={wrapperRef}
        className="hidden lg:flex flex-col justify-center min-h-[100svh] w-full py-20 overflow-hidden"
      >
        {/* Top bar */}
        <div className="mx-auto w-full max-w-[1440px] px-12 flex items-end justify-between gap-6 mb-8">
          <div>
            <SectionLabel index="03" label="Selected Projects" />
            <h2 className="mt-3 font-editorial-display text-[clamp(2.5rem,4.4vw,3.9rem)] uppercase text-ivory leading-[0.94]">
              Featured{" "}
              <span className="font-expressive normal-case text-accent tracking-normal">
                work.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="flex items-baseline gap-2 font-sans">
              <span className="font-editorial-display text-3xl text-ivory">
                0{activeIndex + 1}
              </span>
              <span className="text-xs text-muted tracking-[0.2em]">
                / 0{PORTFOLIO_DATA.projects.length}
              </span>
            </div>
            {/* Scroll progress track */}
            <div className="w-44 h-[2px] bg-ivory/15 rounded-full overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full bg-accent origin-left"
                style={{ transform: "scaleX(0.08)" }}
              />
            </div>
          </div>
        </div>

        {/* Horizontal track */}
        <div
          ref={trackRef}
          className="flex gap-8 pl-12 pr-24 items-stretch will-change-transform"
        >
          {PORTFOLIO_DATA.projects.map((project) => (
            <div
              key={project.id}
              className="w-[min(82vw,1080px)] shrink-0"
            >
              <ProjectCardContent project={project} />
            </div>
          ))}
        </div>

        {/* Bottom quick-read cue */}
        <div className="mx-auto w-full max-w-[1440px] px-12 mt-6 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-muted">
          <span>Scroll vertically to glide through projects</span>
          <span>
            {PORTFOLIO_DATA.projects[activeIndex]?.title} &middot;{" "}
            {PORTFOLIO_DATA.projects[activeIndex]?.category}
          </span>
        </div>
      </div>

      {/* Mobile & Tablet: Natural vertical editorial stack */}
      <div className="lg:hidden py-24 px-5 sm:px-8">
        <div className="border-t border-ivory/10 mb-16" />
        <SectionLabel index="03" label="Selected Projects" />
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
          className="mt-5 font-editorial-display text-[clamp(2.6rem,9vw,4rem)] uppercase text-ivory leading-[0.94]"
        >
          Featured{" "}
          <span className="font-expressive normal-case text-accent tracking-normal">
            work.
          </span>
        </motion.h2>
        <p className="mt-3 text-sm text-muted max-w-md leading-relaxed">
          Five projects from my resume with verified repository and live links
          where publicly available.
        </p>

        <div className="mt-10 flex flex-col gap-7">
          {PORTFOLIO_DATA.projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{
                duration: 0.6,
                delay: idx === 0 ? 0 : 0.05,
                ease: CINEMATIC_EASE,
              }}
            >
              <ProjectCardContent project={project} compact />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
