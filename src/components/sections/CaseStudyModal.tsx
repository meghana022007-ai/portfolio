"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Globe,
  X,
} from "lucide-react";
import type { ProjectItem, ProjectPreview } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { CINEMATIC_EASE } from "@/lib/motion";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (direction: "prev" | "next") => void;
}

function PreviewCanvas({
  project,
  preview,
}: {
  project: ProjectItem;
  preview: ProjectPreview;
}) {
  if (preview.src) {
    return (
      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-hairline bg-surface">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={preview.src}
          alt={preview.alt ?? `${project.title} — ${preview.label}`}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-hairline p-6 sm:p-10 flex flex-col justify-between"
      style={{
        background: `radial-gradient(circle at ${preview.accentShift ?? "78% 24%"}, rgba(169, 155, 203, 0.14) 0%, ${project.surfaceTint} 44%, #181522 100%)`,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(169,155,203,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(169,155,203,0.45) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
          {project.plateLabel}
        </span>
        <span className="text-[11px] uppercase tracking-[0.2em] text-accent">
          {preview.label}
        </span>
      </div>

      <div className="relative z-10 my-auto py-4">
        <p
          aria-hidden="true"
          className="font-editorial-display leading-[0.82] tracking-[-0.04em] text-accent/90 select-none"
          style={{ fontSize: "clamp(4.2rem, 9vw, 7.6rem)" }}
        >
          {project.index}
        </p>
        <p className="mt-2 font-expressive text-2xl sm:text-3xl text-ink">
          {project.title}
        </p>
        <p className="mt-1 text-sm text-muted max-w-md">{preview.caption}</p>
      </div>

      <div className="relative z-10 flex flex-wrap gap-2 pt-4 border-t border-hairline">
        {preview.keywords.map((kw) => (
          <span
            key={kw}
            className="text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded bg-charcoal/55 border border-hairline text-ink/85"
          >
            {kw}
          </span>
        ))}
      </div>
    </div>
  );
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
            className="relative w-full max-w-5xl max-h-[92svh] overflow-y-auto glass-panel rounded-3xl p-5 sm:p-8 lg:p-10 shadow-[0_32px_100px_rgba(0,0,0,0.65)]"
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
                <p className="mt-1.5 font-expressive text-lg text-muted">
                  {project.subtitle}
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

            {/* Interactive preview gallery */}
            <div className="mt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${project.id}-${activePreview.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: CINEMATIC_EASE }}
                >
                  <PreviewCanvas project={project} preview={activePreview} />
                </motion.div>
              </AnimatePresence>

              <div
                role="tablist"
                aria-label="Project views"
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
            </div>

            {/* Narrative */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-hairline">
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.22em] text-accent font-medium mb-2">
                  Problem
                </h4>
                <p className="text-sm text-muted leading-relaxed">
                  {project.problem}
                </p>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.22em] text-accent font-medium mb-2">
                  Solution
                </h4>
                <p className="text-sm text-muted leading-relaxed">
                  {project.solution}
                </p>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.22em] text-ink/85 font-medium mb-2">
                  Contribution
                </h4>
                <p className="text-sm text-ink/90 leading-relaxed">
                  {project.contribution}
                </p>
              </div>
            </div>

            {/* Stack + actions */}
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
                {project.index} / 05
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
