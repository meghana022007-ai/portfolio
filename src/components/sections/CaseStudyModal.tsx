"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Github,
  Globe,
  X,
} from "lucide-react";
import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolio";
import { ProjectMockup } from "@/components/sections/ProjectMockup";
import { cn } from "@/lib/cn";
import { CINEMATIC_EASE } from "@/lib/motion";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (direction: "prev" | "next") => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onSelectProject,
}: CaseStudyModalProps) {
  const [previewIdx, setPreviewIdx] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setPreviewIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    window.__lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onSelectProject("next");
      if (e.key === "ArrowLeft") onSelectProject("prev");
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose, onSelectProject]);

  const activePreview =
    project?.previews[previewIdx] ?? project?.previews[0] ?? null;

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && activePreview && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
          className="fixed inset-0 z-[70] bg-charcoal/88 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 lg:p-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: CINEMATIC_EASE }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative w-full max-w-5xl max-h-[92svh] overflow-y-auto no-scrollbar glass-panel rounded-3xl p-5 sm:p-8 lg:p-10 shadow-[0_32px_100px_rgba(0,0,0,0.65)]"
          >
            {/* Header row */}
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-hairline">
              <div>
                <div className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em]">
                  <span className="text-accent font-medium">
                    Project {project.index}
                  </span>
                  <span aria-hidden="true" className="h-px w-5 bg-accent/35" />
                  <span className="text-muted">{project.category}</span>
                </div>
                <h3 className="mt-2 font-editorial-display text-4xl sm:text-5xl uppercase text-ink leading-[0.94]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-muted max-w-2xl">
                  {project.shortDescription}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-hairline hover:border-accent/45 bg-surface text-ink transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Project visual */}
            <div className="mt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${project.id}-${activePreview.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: CINEMATIC_EASE }}
                >
                  <ProjectMockup
                    project={project}
                    preview={activePreview}
                    size="modal"
                  />
                </motion.div>
              </AnimatePresence>

              {project.previews.length > 1 && (
                <div
                  role="tablist"
                  aria-label="Project visuals"
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {project.previews.map((prev, idx) => {
                    const selected = idx === previewIdx;
                    return (
                      <button
                        key={prev.id}
                        role="tab"
                        type="button"
                        aria-selected={selected}
                        onClick={() => setPreviewIdx(idx)}
                        className={cn(
                          "px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide border transition-colors cursor-pointer",
                          selected
                            ? "bg-accent border-accent text-charcoal font-semibold"
                            : "bg-surface/75 border-hairline text-muted hover:text-ink hover:border-accent/35"
                        )}
                      >
                        0{idx + 1} · {prev.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Case study narrative */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-hairline">
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.22em] text-accent font-medium mb-2">
                  Problem Addressed
                </h4>
                <p className="text-sm text-muted leading-relaxed">
                  {project.problem}
                </p>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.22em] text-accent font-medium mb-2">
                  Proposed Solution
                </h4>
                <p className="text-sm text-muted leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key features & personal contribution */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-hairline">
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.22em] text-ink/85 font-medium mb-3">
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {project.keyFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-muted leading-relaxed"
                    >
                      <Check
                        className="w-4 h-4 text-accent shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.22em] text-ink/85 font-medium mb-2">
                  Personal Contribution
                </h4>
                <p className="text-sm text-ink/90 leading-relaxed">
                  {project.contribution}
                </p>
              </div>
            </div>

            {/* Stack + verified links */}
            <div className="mt-8 pt-6 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-5">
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

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href={`/projects/${project.id}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent hover:bg-accent-hover text-charcoal text-xs font-semibold tracking-wide transition-colors"
                >
                  <span>Full Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-hairline hover:border-hairline-strong text-ink text-xs font-medium tracking-wide hover:bg-surface transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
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
              </div>
            </div>

            {/* Next / Previous navigation */}
            <div className="mt-8 pt-5 border-t border-hairline flex items-center justify-between">
              <button
                type="button"
                onClick={() => onSelectProject("prev")}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted hover:text-ink transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
                {project.index} / 0{PORTFOLIO_DATA.projects.length}
              </span>
              <button
                type="button"
                onClick={() => onSelectProject("next")}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted hover:text-ink transition-colors cursor-pointer"
              >
                <span>Next Project</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
