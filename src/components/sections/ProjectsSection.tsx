"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github, Globe } from "lucide-react";
import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProjectMockup } from "@/components/sections/ProjectMockup";
import { CaseStudyModal } from "@/components/sections/CaseStudyModal";
import { cn } from "@/lib/cn";
import {
  CINEMATIC_EASE,
  prefersReducedMotion,
  REVEAL_VIEWPORT,
} from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

function formatCount(n: number) {
  return String(n).padStart(2, "0");
}

function ProjectExhibitionSlide({
  project,
  priority = false,
}: {
  project: ProjectItem;
  priority?: boolean;
}) {
  const leadPreview = project.previews[0];
  const href = `/projects/${project.id}`;

  return (
    <article
      id={`project-${project.id}`}
      className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch rounded-2xl bg-surface/45 border border-hairline hover:border-hairline-strong p-5 sm:p-6 lg:p-8 h-full transition-colors duration-300"
    >
      {/* Visual centerpiece (~58–60% width on desktop) */}
      <Link
        href={href}
        className="lg:col-span-7 block rounded-2xl focus-visible:outline-accent"
      >
        <ProjectMockup
          project={project}
          preview={leadPreview}
          size="card"
          priority={priority}
        />
      </Link>

      {/* Editorial narrative (~40% width on desktop) */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-6 py-1">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2.5 text-[10px] sm:text-[11px] uppercase tracking-[0.22em]">
              <span className="text-accent font-medium tabular-nums">
                {project.index}
              </span>
              <span aria-hidden="true" className="h-px w-5 bg-hairline-strong" />
              <span className="text-muted">{project.category}</span>
            </div>
            {project.tag && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-[0.16em] bg-card border border-hairline-strong text-accent font-medium">
                {project.tag}
              </span>
            )}
          </div>

          <h3 className="mt-5 font-editorial-display text-[clamp(2.15rem,3.3vw,3.25rem)] uppercase text-ink leading-[0.92]">
            <Link
              href={href}
              className="hover:text-accent transition-colors duration-200 focus-visible:outline-accent"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-3.5 text-sm sm:text-[15px] text-ink/90 leading-[1.68] max-w-md">
            {project.shortDescription}
          </p>

          <div className="mt-5 pt-4 border-t border-hairline">
            <p className="text-[10px] uppercase tracking-[0.22em] text-accent font-medium mb-1.5">
              Contribution
            </p>
            <p className="text-xs sm:text-sm text-muted leading-relaxed max-w-md">
              {project.contribution}
            </p>
          </div>
        </div>

        {/* Restrained stack tags & consistent actions */}
        <div className="flex flex-col gap-4 pt-4 border-t border-hairline">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-charcoal/80 border border-hairline text-ink/90"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href={href}
              className="group/btn inline-flex items-center gap-1.5 h-11 lg:h-9 px-4 rounded-full bg-accent hover:bg-accent-hover text-charcoal text-xs font-semibold tracking-wide transition-colors"
            >
              <span>Case Study</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-1.5 h-11 lg:h-9 px-4 rounded-full border border-hairline hover:border-hairline-strong text-ink text-xs font-medium tracking-wide hover:bg-card transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Live Site</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-1.5 h-11 lg:h-9 px-4 rounded-full border border-hairline hover:border-hairline-strong text-ink text-xs font-medium tracking-wide hover:bg-card transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const activeIndexRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );

  const projects = PORTFOLIO_DATA.projects;
  const total = projects.length;
  const selectedProject =
    projects.find((p) => p.id === selectedProjectId) ?? null;

  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Preserve Phase 04 cross-section jump from Skills "APPLIED IN" chips
  useEffect(() => {
    const onOpenProject = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (projects.some((p) => p.id === id)) {
        setSelectedProjectId(id);
      }
    };
    window.addEventListener("portfolio:open-project", onOpenProject);
    return () =>
      window.removeEventListener("portfolio:open-project", onOpenProject);
  }, [projects]);

  const handleCycleProject = (direction: "prev" | "next") => {
    if (!selectedProjectId) return;
    const idx = projects.findIndex((p) => p.id === selectedProjectId);
    const nextIdx =
      direction === "next" ? (idx + 1) % total : (idx - 1 + total) % total;
    setSelectedProjectId(projects[nextIdx].id);
  };

  const jumpToProject = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(total - 1, idx));
      const st = scrollTriggerRef.current;

      if (st && total > 1) {
        const progress = clamped / (total - 1);
        const targetY = st.start + (st.end - st.start) * progress;
        if (window.__lenis) {
          window.__lenis.scrollTo(targetY, { duration: 0.9 });
        } else {
          window.scrollTo({ top: targetY, behavior: "smooth" });
        }
        return;
      }

      const el = document.getElementById(`project-${projects[clamped].id}`);
      if (el) {
        if (window.__lenis) {
          window.__lenis.scrollTo(el, { offset: -96, duration: 0.85 });
        } else {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    },
    [projects, total]
  );

  useEffect(() => {
    if (reducedMotion || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track) return;

      const getScrollAmount = () => {
        const lastCard = track.lastElementChild as HTMLElement | null;
        if (!lastCard) {
          return Math.max(0, track.scrollWidth - window.innerWidth + 96);
        }
        const style = window.getComputedStyle(track);
        const padRight = parseFloat(style.paddingRight) || 48;
        const rightEdge = lastCard.offsetLeft + lastCard.offsetWidth + padRight;
        return Math.max(0, rightEdge - window.innerWidth);
      };

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: () => `+=${Math.max(getScrollAmount(), 420)}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              total - 1,
              Math.max(0, Math.round(self.progress * (total - 1)))
            );
            if (idx !== activeIndexRef.current) {
              activeIndexRef.current = idx;
              setActiveIndex(idx);
            }
          },
        },
      });

      scrollTriggerRef.current = tween.scrollTrigger ?? null;

      return () => {
        scrollTriggerRef.current = null;
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [reducedMotion, total]);

  // Restore position when returning from /projects/[slug]?... via /?project=<slug>#projects
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("project");
    if (!slug) return;
    const idx = projects.findIndex((p) => p.id === slug);
    if (idx === -1) return;

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      jumpToProject(idx);
    }, 280);

    return () => window.clearTimeout(timer);
  }, [projects, jumpToProject]);

  return (
    <section
      id="projects"
      aria-label="Selected Work"
      className="relative z-[20] w-full bg-charcoal"
    >
      {/* Desktop horizontal ScrollTrigger exhibition (kept mounted so React never races GSAP pin-spacer) */}
      <div
        ref={wrapperRef}
        className={cn(
          "hidden flex-col justify-center min-h-[100svh] w-full py-18 overflow-hidden",
          !reducedMotion && "lg:flex"
        )}
      >
          <div className="mx-auto w-full max-w-[1440px] px-12 flex items-end justify-between gap-8 mb-8">
            <div>
              <SectionLabel index="03" label="SELECTED WORK" />
              <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h2 className="font-editorial-display text-[clamp(2.6rem,4.6vw,4.15rem)] uppercase text-ink leading-[0.92]">
                  FROM IDEAS
                </h2>
                <span className="font-expressive text-[clamp(1.7rem,3vw,2.6rem)] text-accent leading-[1.08]">
                  to interfaces.
                </span>
              </div>
              <p className="mt-3 text-sm sm:text-[15px] text-muted max-w-xl leading-relaxed">
                A collection of projects exploring development, design,
                accessibility and cybersecurity. Each project represents an
                opportunity to solve practical problems, experiment with
                technology and create meaningful digital experiences.
              </p>
            </div>

            {/* Progress counter & interactive segmented controls */}
            <div className="flex flex-col items-end gap-3 shrink-0 pb-1">
              <div
                aria-live="polite"
                className="flex items-baseline gap-2 tabular-nums"
              >
                <span className="font-editorial-display text-3xl text-accent leading-none">
                  {formatCount(activeIndex + 1)}
                </span>
                <span className="text-xs text-muted tracking-[0.2em]">
                  / {formatCount(total)}
                </span>
              </div>

              <div
                role="group"
                aria-label="Jump to project"
                className="flex items-center gap-2"
              >
                {projects.map((p, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => jumpToProject(idx)}
                      aria-label={`Jump to project ${p.index}: ${p.title}`}
                      aria-current={isActive ? "true" : undefined}
                      className="group/seg py-2 cursor-pointer focus-visible:outline-accent"
                    >
                      <span
                        className={cn(
                          "block h-[3px] rounded-full transition-all duration-300",
                          isActive
                            ? "w-10 bg-accent"
                            : "w-5 bg-hairline-strong group-hover/seg:bg-accent/60"
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Horizontal exhibition track */}
          <div
            ref={trackRef}
            className="flex gap-8 pl-12 pr-12 items-stretch will-change-transform"
          >
            {projects.map((project, idx) => (
              <div
                key={project.id}
                className="w-[min(86vw,1200px)] lg:h-[clamp(440px,56svh,520px)] shrink-0"
              >
                <ProjectExhibitionSlide
                  project={project}
                  priority={idx === 0}
                />
              </div>
            ))}
          </div>

          <div className="mx-auto w-full max-w-[1440px] px-12 mt-6 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-subtle">
            <span>Scroll to explore &middot; Click any project for full case study</span>
            <span className="text-muted">
              {projects[activeIndex]?.index} &middot; {projects[activeIndex]?.title}
            </span>
          </div>
      </div>

      {/* Mobile, Tablet & Reduced-Motion vertical exhibition */}
      <div
        className={cn(
          "py-20 px-5 sm:px-8 lg:px-12",
          !reducedMotion && "lg:hidden"
        )}
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="border-t border-hairline mb-12" />
          <SectionLabel index="03" label="SELECTED WORK" />
          <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
              className="font-editorial-display text-[clamp(2.5rem,9vw,4.1rem)] uppercase text-ink leading-[0.92]"
            >
              FROM IDEAS
            </motion.h2>
            <span className="font-expressive text-[clamp(1.6rem,5.5vw,2.5rem)] text-accent leading-[1.08]">
              to interfaces.
            </span>
          </div>
          <p className="mt-3 text-sm sm:text-[15px] text-muted max-w-xl leading-relaxed">
            A collection of projects exploring development, design, accessibility
            and cybersecurity. Each project represents an opportunity to solve
            practical problems, experiment with technology and create meaningful
            digital experiences.
          </p>

          <div className="mt-10 flex flex-col gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{
                  duration: 0.55,
                  delay: idx === 0 ? 0 : 0.04,
                  ease: CINEMATIC_EASE,
                }}
              >
                <ProjectExhibitionSlide
                  project={project}
                  priority={idx === 0}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick-view modal preserved for Skills "APPLIED IN" cross-section jumps */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onSelectProject={handleCycleProject}
      />
    </section>
  );
}
