import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Github,
  Globe,
} from "lucide-react";
import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolio";
import { ProjectMockup } from "@/components/sections/ProjectMockup";
import { GrainOverlay } from "@/components/ui/GrainOverlay";

interface CaseStudyViewProps {
  project: ProjectItem;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
}

export function CaseStudyView({
  project,
  prevProject,
  nextProject,
}: CaseStudyViewProps) {
  const total = String(PORTFOLIO_DATA.projects.length).padStart(2, "0");
  const leadPreview = project.previews[0];
  const backHref = `/?project=${project.id}#projects`;

  return (
    <div className="min-h-screen bg-charcoal text-ink relative">
      <GrainOverlay />

      {/* Minimal top editorial navigation bar */}
      <header className="sticky top-0 z-[40] w-full bg-charcoal/85 backdrop-blur-md border-b border-hairline pt-[env(safe-area-inset-top)]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6 min-w-0">
            <Link
              href="/"
              className="inline-flex items-baseline font-editorial-display text-lg tracking-[0.06em] text-ink hover:text-accent transition-colors shrink-0"
              aria-label="MN. — Back to home"
            >
              MN<span className="text-accent">.</span>
            </Link>
            <span aria-hidden="true" className="h-4 w-px bg-hairline-strong" />
            <Link
              href={backHref}
              className="inline-flex items-center gap-1.5 min-h-[44px] text-xs uppercase tracking-[0.18em] text-muted hover:text-ink transition-colors truncate"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>
          </div>

          <div className="flex items-center gap-3 shrink-0 tabular-nums">
            <span className="text-xs font-medium text-accent">
              {project.index}
            </span>
            <span className="text-xs text-subtle">/ {total}</span>
          </div>
        </div>
      </header>

      <main id="main-content" className="relative z-[10]">
        {/* Hero header */}
        <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-10 sm:pb-14 animate-case-study-enter">
          <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.22em]">
            <span className="text-accent font-medium tabular-nums">
              CASE STUDY {project.index}
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-hairline-strong" />
            <span className="text-muted">{project.category}</span>
            {project.tag && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] tracking-[0.16em] bg-card border border-hairline-strong text-accent font-medium">
                {project.tag}
              </span>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-editorial-display uppercase text-[clamp(2.55rem,8vw,6.8rem)] text-ink leading-[0.88] tracking-[-0.01em] break-words">
                {project.title}
              </h1>
              <p className="mt-3 font-expressive text-xl sm:text-2xl text-accent">
                {project.subtitle}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-5 lg:pb-2">
              <p className="text-sm sm:text-[15px] text-muted leading-[1.68]">
                {project.shortDescription}
              </p>

              {(project.liveUrl || project.repoUrl) && (
                <div className="flex flex-wrap items-center gap-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-accent hover:bg-accent-hover text-charcoal text-xs font-semibold tracking-wide transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Visit Live Site</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 h-10 px-5 rounded-full border border-hairline hover:border-hairline-strong text-ink text-xs font-medium tracking-wide hover:bg-surface transition-colors"
                    >
                      <Github
                        className="w-3.5 h-3.5 text-accent"
                        aria-hidden="true"
                      />
                      <span>View Repository</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Full-width visual centerpiece */}
        <section
          aria-label={`${project.title} visual showcase`}
          className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24 animate-case-study-enter"
          style={{ animationDelay: "70ms" }}
        >
          <ProjectMockup
            project={project}
            preview={leadPreview}
            size="hero"
            priority
          />
          <p className="mt-4 text-xs text-subtle tracking-wide">
            {leadPreview.caption}
          </p>
        </section>

        {/* Metadata strip */}
        <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="border-t border-b border-hairline py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-accent font-medium">
                Role
              </p>
              <p className="mt-2 text-sm text-ink font-medium">{project.role}</p>
              {project.teamContext && (
                <p className="mt-1 text-xs text-muted">{project.teamContext}</p>
              )}
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-accent font-medium">
                Discipline
              </p>
              <p className="mt-2 text-sm text-ink">{project.category}</p>
            </div>

            <div className="sm:col-span-2">
              <p className="text-[10px] uppercase tracking-[0.22em] text-accent font-medium">
                Technologies
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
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
          </div>
        </section>

        {/* Editorial narrative — open layout, zero boxed paragraphs */}
        <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-16 sm:space-y-20">
          {/* Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
                01 &middot; Overview
              </p>
            </div>
            <div className="lg:col-span-8">
              <p className="text-lg sm:text-[21px] text-ink/95 leading-[1.6] max-w-3xl font-normal">
                {project.overview}
              </p>
            </div>
          </div>

          <div className="border-t border-hairline" />

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
                02 &middot; Context
              </p>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <h2 className="font-sans text-xl font-semibold text-ink tracking-tight">
                  Problem Statement
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] text-muted leading-[1.72]">
                  {project.problem}
                </p>
              </div>
              <div>
                <h2 className="font-sans text-xl font-semibold text-ink tracking-tight">
                  Proposed Solution
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] text-muted leading-[1.72]">
                  {project.solution}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-hairline" />

          {/* Personal Role & Contribution */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
                03 &middot; Contribution
              </p>
            </div>
            <div className="lg:col-span-8 max-w-3xl">
              <h2 className="font-sans text-xl sm:text-2xl font-semibold text-ink tracking-tight">
                {project.role}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-ink/90 leading-[1.72]">
                {project.contribution}
              </p>
              {project.teamContext && (
                <p className="mt-3 text-xs sm:text-sm text-muted leading-relaxed">
                  Scope note: {project.teamContext}. Individual work focused on
                  the frontend interaction experience described above.
                </p>
              )}
            </div>
          </div>

          <div className="border-t border-hairline" />

          {/* Key Features */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
                04 &middot; Key Features
              </p>
            </div>
            <div className="lg:col-span-8 max-w-3xl">
              <ul className="divide-y divide-hairline border-t border-b border-hairline">
                {project.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="py-4 flex items-start gap-3.5 text-sm sm:text-[15px] text-ink/90 leading-relaxed"
                  >
                    <Check
                      className="w-4 h-4 text-accent shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Learning outcomes (only where supported) */}
          {project.learningOutcomes && project.learningOutcomes.length > 0 && (
            <>
              <div className="border-t border-hairline" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
                <div className="lg:col-span-4">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-accent font-medium">
                    05 &middot; Takeaways
                  </p>
                </div>
                <div className="lg:col-span-8 max-w-3xl">
                  <ul className="space-y-4">
                    {project.learningOutcomes.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-4 text-sm sm:text-[15px] text-muted leading-[1.7]"
                      >
                        <span className="text-[11px] text-accent font-medium tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </section>

        {/* Next / Previous Project Navigation */}
        <section
          aria-label="More projects"
          className="border-t border-hairline bg-surface/55"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
              <Link
                href={`/projects/${prevProject.id}`}
                className="group flex flex-col gap-2 py-2 focus-visible:outline-accent"
              >
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-subtle group-hover:text-accent transition-colors">
                  <ArrowLeft
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                  <span>Previous Project &middot; {prevProject.index}</span>
                </span>
                <span className="font-editorial-display uppercase text-3xl sm:text-4xl text-ink group-hover:text-accent transition-colors leading-[0.94]">
                  {prevProject.title}
                </span>
                <span className="text-xs sm:text-sm text-muted">
                  {prevProject.category}
                </span>
              </Link>

              <Link
                href={`/projects/${nextProject.id}`}
                className="group flex flex-col md:items-end md:text-right gap-2 py-2 focus-visible:outline-accent"
              >
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-subtle group-hover:text-accent transition-colors">
                  <span>Next Project &middot; {nextProject.index}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
                <span className="font-editorial-display uppercase text-3xl sm:text-4xl text-ink group-hover:text-accent transition-colors leading-[0.94]">
                  {nextProject.title}
                </span>
                <span className="text-xs sm:text-sm text-muted">
                  {nextProject.category}
                </span>
              </Link>
            </div>

            <div className="mt-12 pt-8 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
              <Link
                href={backHref}
                className="inline-flex items-center gap-2 uppercase tracking-[0.18em] text-ink hover:text-accent transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Return to Selected Work</span>
              </Link>
              <span>
                &copy; {new Date().getFullYear()}{" "}
                {PORTFOLIO_DATA.identity.fullName}
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
