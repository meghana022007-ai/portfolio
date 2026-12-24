"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Globe, Layers } from "lucide-react";
import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CaseStudyModal } from "@/components/sections/CaseStudyModal";
import { cn } from "@/lib/cn";
import {
  CINEMATIC_EASE,
  prefersReducedMotion,
  REVEAL_VIEWPORT,
} from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

function ProjectVisualPanel({
  project,
  onOpen,
}: {
  project: ProjectItem;
  onOpen: () => void;
}) {
  const leadPreview = project.previews[0];

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open ${project.title} details`}
      className="relative w-full text-left overflow-hidden rounded-2xl border border-hairline min-h-[260px] sm:min-h-[320px] lg:min-h-[420px] p-6 sm:p-8 flex flex-col justify-between group cursor-pointer focus-visible:outline-accent"
      style={{
        background: leadPreview?.src
          ? "#181522"
          : `radial-gradient(circle at 78% 24%, rgba(169, 155, 203, 0.14) 0%, ${project.surfaceTint} 44%, #181522 100%)`,
      }}
    >
      {leadPreview?.src ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={leadPreview.src}
            alt={leadPreview.alt ?? project.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/25 to-charcoal/40"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(169,155,203,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(169,155,203,0.45) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />
      )}

      {/* Top row */}
      <div className="relative z-10 flex items-center justify-between gap-3 w-full">
        <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-muted">
          <Layers className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
          {project.plateLabel}
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-accent group-hover:text-ink transition-colors">
          <span>Details</span>
          <ArrowUpRight
            className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>

      {/* Oversized index & title composition */}
      <div className="relative z-10 my-6 select-none">
        <p
          aria-hidden="true"
          className="font-editorial-display leading-[0.82] tracking-[-0.04em] text-accent/90 transition-transform duration-500 ease-out group-hover:scale-[1.03] origin-left"
          style={{ fontSize: "clamp(5.2rem, 10.5vw, 9.2rem)" }}
        >
          {project.index}
        </p>
        <p className="mt-3 font-expressive text-xl sm:text-2xl lg:text-3xl text-ink leading-snug">
          {project.title}
        </p>
        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">
          {project.subtitle}
        </p>
      </div>

      {/* Bottom keyword row */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-hairline w-full">
        <div className="flex flex-wrap gap-1.5">
          {leadPreview?.keywords.map((kw) => (
            <span
              key={kw}
              className="text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 rounded bg-charcoal/55 border border-hairline text-ink/85"
            >
              {kw}
            </span>
          ))}
        </div>
        <span className="text-[10px] uppercase tracking-[0.18em] text-muted">
          {project.previews.length} views
        </span>
      </div>
    </button>
  );
}

function ProjectCardContent({
  project,
  onOpen,
  compact = false,
}: {
  project: ProjectItem;
  onOpen: () => void;
  compact?: boolean;
}) {
  return (
    <article
      className={cn(
        "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch glass-panel rounded-3xl p-5 sm:p-7 lg:p-9 h-full transition-colors duration-300 hover:border-accent/30",
        compact && "lg:p-8"
      )}
    >
      <div className="lg:col-span-5">
        <ProjectVisualPanel project={project} onOpen={onOpen} />
      </div>

      <div className="lg:col-span-7 flex flex-col justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em]">
              <span className="text-accent font-medium">{project.index}</span>
              <span aria-hidden="true" className="h-px w-5 bg-accent/35" />
              <span className="text-muted">{project.category}</span>
            </div>
            {project.tag && (
              <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.18em] bg-surface border border-accent/30 text-accent font-medium">
                {project.tag}
              </span>
            )}
          </div>

          <h3 className="mt-4 font-editorial-display text-[clamp(2.2rem,3.6vw,3.4rem)] uppercase text-ink leading-[0.94]">
            {project.title}
          </h3>

          <p className="mt-3 text-[15px] sm:text-base text-ink/90 leading-relaxed">
            {project.shortDescription}
          </p>

          <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-hairline">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.22em] text-accent font-medium mb-1">
                Problem
              </dt>
              <dd className="text-xs sm:text-[13px] text-muted leading-relaxed">
                {project.problem}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.22em] text-accent font-medium mb-1">
                Approach
              </dt>
              <dd className="text-xs sm:text-[13px] text-muted leading-relaxed">
                {project.solution}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-[10px] uppercase tracking-[0.22em] text-ink/80 font-medium mb-1">
                My Role
              </dt>
              <dd className="text-xs sm:text-[13px] text-ink/90 leading-relaxed">
                {project.contribution}
              </dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-5 border-t border-hairline">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-subtle mb-2">
              Technologies
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-surface border border-hairline text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent hover:bg-accent-hover text-charcoal text-xs font-semibold tracking-wide transition-colors"
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-hairline hover:border-accent/45 text-ink text-xs font-medium tracking-wide hover:bg-surface transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Repository</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-hairline hover:border-accent/45 bg-surface/70 hover:bg-surface text-ink text-xs font-medium tracking-wide transition-colors cursor-pointer"
            >
              <span>View Case Study</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            </button>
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
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );

  const selectedProject =
    PORTFOLIO_DATA.projects.find((p) => p.id === selectedProjectId) ?? null;

  const handleCycleProject = (direction: "prev" | "next") => {
    if (!selectedProjectId) return;
    const idx = PORTFOLIO_DATA.projects.findIndex(
      (p) => p.id === selectedProjectId
    );
    const total = PORTFOLIO_DATA.projects.length;
    const nextIdx =
      direction === "next" ? (idx + 1) % total : (idx - 1 + total) % total;
    setSelectedProjectId(PORTFOLIO_DATA.projects[nextIdx].id);
  };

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
      aria-label="Projects"
      className="relative z-[20] w-full bg-charcoal"
    >
      {/* Desktop horizontal ScrollTrigger showcase */}
      <div
        ref={wrapperRef}
        className="hidden lg:flex flex-col justify-center min-h-[100svh] w-full py-20 overflow-hidden"
      >
        <div className="mx-auto w-full max-w-[1440px] px-12 flex items-end justify-between gap-6 mb-8">
          <div>
            <SectionLabel index="03" label="Projects" />
            <h2 className="mt-3 font-editorial-display text-[clamp(2.5rem,4.4vw,3.9rem)] uppercase text-ink leading-[0.94]">
              Things I&apos;ve{" "}
              <span className="font-expressive normal-case text-accent tracking-normal">
                built.
              </span>
            </h2>
            <p className="mt-2.5 text-sm text-muted max-w-lg">
              A selection of projects that reflect my interests in software
              development, accessibility, design and problem-solving.
            </p>
          </div>

          <div className="flex flex-col items-end gap-3 shrink-0">
            <div className="flex items-baseline gap-2 font-sans">
              <span className="font-editorial-display text-3xl text-accent">
                0{activeIndex + 1}
              </span>
              <span className="text-xs text-muted tracking-[0.2em]">
                / 0{PORTFOLIO_DATA.projects.length}
              </span>
            </div>
            <div className="w-44 h-[2px] bg-accent/20 rounded-full overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full bg-accent origin-left"
                style={{ transform: "scaleX(0.08)" }}
              />
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-8 pl-12 pr-24 items-stretch will-change-transform"
        >
          {PORTFOLIO_DATA.projects.map((project) => (
            <div
              key={project.id}
              className="w-[min(82vw,1080px)] shrink-0"
            >
              <ProjectCardContent
                project={project}
                onOpen={() => setSelectedProjectId(project.id)}
              />
            </div>
          ))}
        </div>

        <div className="mx-auto w-full max-w-[1440px] px-12 mt-6 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-muted">
          <span>Scroll to browse projects · Select any card for details</span>
          <span>
            {PORTFOLIO_DATA.projects[activeIndex]?.title} &middot;{" "}
            {PORTFOLIO_DATA.projects[activeIndex]?.category}
          </span>
        </div>
      </div>

      {/* Mobile & Tablet vertical stack */}
      <div className="lg:hidden py-24 px-5 sm:px-8">
        <div className="border-t border-hairline mb-16" />
        <SectionLabel index="03" label="Projects" />
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
          className="mt-5 font-editorial-display text-[clamp(2.6rem,9vw,4rem)] uppercase text-ink leading-[0.94]"
        >
          Things I&apos;ve{" "}
          <span className="font-expressive normal-case text-accent tracking-normal">
            built.
          </span>
        </motion.h2>
        <p className="mt-3 text-sm text-muted max-w-md leading-relaxed">
          A selection of projects that reflect my interests in software
          development, accessibility, design and problem-solving.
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
              <ProjectCardContent
                project={project}
                onOpen={() => setSelectedProjectId(project.id)}
                compact
              />
            </motion.div>
          ))}
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onSelectProject={handleCycleProject}
      />
    </section>
  );
}
