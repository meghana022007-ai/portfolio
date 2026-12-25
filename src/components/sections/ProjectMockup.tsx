import Image from "next/image";
import {
  BookOpen,
  Captions,
  MessageSquare,
  Satellite,
  Volume2,
} from "lucide-react";
import type { ProjectItem, ProjectPreview } from "@/data/portfolio";
import { cn } from "@/lib/cn";

interface ProjectMockupProps {
  project: ProjectItem;
  preview: ProjectPreview;
  size?: "card" | "modal" | "hero";
  priority?: boolean;
  className?: string;
}

/**
 * Art-directed editorial concept cover for projects without authentic screenshots.
 * Communicates each project's domain through typography, restrained vector geometry
 * and thematic symbolism — never imitating a fake application screenshot or dashboard.
 */
function AccessLearnConceptArt({
  project,
  preview,
  size,
}: {
  project: ProjectItem;
  preview: ProjectPreview;
  size: "card" | "modal" | "hero";
}) {
  return (
    <div
      className={cn(
        "relative flex-1 flex flex-col justify-between overflow-hidden",
        size === "hero" ? "p-7 sm:p-12 lg:p-14" : "p-6 sm:p-8"
      )}
      style={{
        background: `radial-gradient(ellipse at ${preview.accentShift ?? "78% 26%"}, rgba(180, 164, 213, 0.16) 0%, #1F1C2A 46%, #14121C 100%)`,
      }}
    >
      {/* Sound-wave inspired editorial geometry (strictly decorative) */}
      <svg
        viewBox="0 0 360 200"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 w-[58%] max-w-[360px] opacity-[0.22]"
      >
        <circle
          cx="250"
          cy="100"
          r="92"
          stroke="#B4A4D5"
          strokeWidth="0.8"
          strokeDasharray="3 6"
        />
        <circle cx="250" cy="100" r="64" stroke="#B4A4D5" strokeWidth="0.9" />
        <circle cx="250" cy="100" r="36" stroke="#B4A4D5" strokeWidth="1" />
        {[24, 42, 68, 96, 62, 110, 84, 52, 74, 38, 22].map((h, i) => (
          <rect
            key={i}
            x={14 + i * 16}
            y={100 - h / 2}
            width="4"
            height={h}
            rx="2"
            fill="#B4A4D5"
            fillOpacity={0.28 + (i % 3) * 0.22}
          />
        ))}
      </svg>

      {/* Top row */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <span className="text-[10px] uppercase tracking-[0.24em] text-accent font-medium">
          {project.plateLabel}
        </span>
        <div className="flex items-center gap-2 text-accent">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-charcoal/70 border border-hairline">
            <Captions className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-charcoal/70 border border-hairline">
            <Volume2 className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-charcoal/70 border border-hairline">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
          </span>
        </div>
      </div>

      {/* Center typography + caption-rhythm bars */}
      <div className="relative z-10 my-auto py-7">
        <div className="mb-5 flex flex-col gap-1.5 max-w-[160px]" aria-hidden="true">
          <span className="block h-[3px] w-full rounded-full bg-accent/70" />
          <span className="block h-[3px] w-3/4 rounded-full bg-accent/40" />
          <span className="block h-[3px] w-1/2 rounded-full bg-ink/25" />
        </div>

        <p
          className={cn(
            "font-editorial-display uppercase text-ink leading-[0.9]",
            size === "hero"
              ? "text-[clamp(3rem,6.4vw,5.4rem)]"
              : "text-[clamp(2.35rem,4.1vw,3.8rem)]"
          )}
        >
          ACCESS<span className="text-accent">LEARN</span>
        </p>

        <p className="mt-2.5 font-expressive text-base sm:text-xl text-accent/95">
          Captions, speech &amp; inclusive flow.
        </p>
        <p className="mt-2.5 text-xs sm:text-sm text-muted max-w-md leading-relaxed">
          {preview.caption}
        </p>
      </div>

      {/* Footer conceptual descriptors */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-3.5 border-t border-hairline">
        <div className="flex flex-wrap gap-1.5">
          {preview.keywords.map((kw) => (
            <span
              key={kw}
              className="text-[10px] uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full bg-charcoal/70 border border-hairline text-ink/85"
            >
              {kw}
            </span>
          ))}
        </div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-subtle tabular-nums">
          {project.index}
        </span>
      </div>
    </div>
  );
}

function SatQueryConceptArt({
  project,
  preview,
  size,
}: {
  project: ProjectItem;
  preview: ProjectPreview;
  size: "card" | "modal" | "hero";
}) {
  return (
    <div
      className={cn(
        "relative flex-1 flex flex-col justify-between overflow-hidden",
        size === "hero" ? "p-7 sm:p-12 lg:p-14" : "p-6 sm:p-8"
      )}
      style={{
        background: `radial-gradient(ellipse at ${preview.accentShift ?? "76% 24%"}, rgba(180, 164, 213, 0.16) 0%, #1C1927 46%, #12111A 100%)`,
      }}
    >
      {/* Geospatial grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(180,164,213,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(180,164,213,0.18) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Orbital geometry & abstract coordinate ticks */}
      <svg
        viewBox="0 0 380 260"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-1/2 -translate-y-1/2 w-[62%] max-w-[390px] opacity-[0.38]"
      >
        <ellipse
          cx="225"
          cy="130"
          rx="132"
          ry="48"
          transform="rotate(-18 225 130)"
          stroke="#B4A4D5"
          strokeWidth="0.9"
          strokeDasharray="4 6"
        />
        <ellipse
          cx="225"
          cy="130"
          rx="96"
          ry="96"
          stroke="#B4A4D5"
          strokeWidth="0.7"
          strokeOpacity="0.6"
        />
        <ellipse
          cx="225"
          cy="130"
          rx="58"
          ry="58"
          stroke="#B4A4D5"
          strokeWidth="0.85"
          strokeOpacity="0.75"
        />
        <line
          x1="115"
          y1="130"
          x2="335"
          y2="130"
          stroke="#B4A4D5"
          strokeWidth="0.6"
          strokeOpacity="0.45"
        />
        <line
          x1="225"
          y1="20"
          x2="225"
          y2="240"
          stroke="#B4A4D5"
          strokeWidth="0.6"
          strokeOpacity="0.45"
        />
        <circle cx="225" cy="130" r="4" fill="#B4A4D5" />
        <circle cx="332" cy="84" r="3.5" fill="#F3F0F7" />
        <rect
          x="198"
          y="103"
          width="54"
          height="54"
          stroke="#B4A4D5"
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />
      </svg>

      {/* Top row */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <span className="text-[10px] uppercase tracking-[0.24em] text-accent font-medium">
          {project.plateLabel}
        </span>
        <div className="flex items-center gap-2 text-accent">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-charcoal/70 border border-hairline">
            <Satellite className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-charcoal/70 border border-hairline">
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
          </span>
        </div>
      </div>

      {/* Center typography */}
      <div className="relative z-10 my-auto py-7">
        <div
          className="mb-5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-muted"
          aria-hidden="true"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span>Natural Language · Orbit</span>
        </div>

        <p
          className={cn(
            "font-editorial-display uppercase text-ink leading-[0.9]",
            size === "hero"
              ? "text-[clamp(3rem,6.4vw,5.4rem)]"
              : "text-[clamp(2.35rem,4.1vw,3.8rem)]"
          )}
        >
          SATQUERY <span className="text-accent">AI</span>
        </p>

        <p className="mt-2.5 font-expressive text-base sm:text-xl text-accent/95">
          Conversational geospatial exploration.
        </p>
        <p className="mt-2.5 text-xs sm:text-sm text-muted max-w-md leading-relaxed">
          {preview.caption}
        </p>
      </div>

      {/* Footer conceptual descriptors */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-3.5 border-t border-hairline">
        <div className="flex flex-wrap gap-1.5">
          {preview.keywords.map((kw) => (
            <span
              key={kw}
              className="text-[10px] uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full bg-charcoal/70 border border-hairline text-ink/85"
            >
              {kw}
            </span>
          ))}
        </div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-subtle tabular-nums">
          {project.index}
        </span>
      </div>
    </div>
  );
}

export function ProjectMockup({
  project,
  preview,
  size = "card",
  priority = false,
  className,
}: ProjectMockupProps) {
  const hasScreenshot = Boolean(preview.src);
  const naturalW = preview.width ?? 1600;
  const naturalH = preview.height ?? 900;

  return (
    <div
      className={cn(
        "relative w-full rounded-2xl border border-hairline overflow-hidden flex flex-col bg-surface/95 shadow-[0_22px_56px_rgba(0,0,0,0.48)]",
        size === "hero" || size === "modal"
          ? "w-full"
          : hasScreenshot
            ? "lg:h-full lg:min-h-[360px]"
            : "h-full min-h-[260px] sm:min-h-[300px] lg:min-h-[360px]",
        className
      )}
    >
      {/* Minimal browser frame strictly for authentic screenshots */}
      {hasScreenshot && (
        <div className="flex items-center justify-between gap-3 px-4 h-8 sm:h-9 border-b border-hairline bg-charcoal/95 shrink-0">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-accent/45" />
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-ink/20" />
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-ink/12" />
          </div>
          <div className="flex-1 max-w-[260px] mx-auto px-3 py-0.5 rounded-full bg-surface border border-hairline text-[10px] text-muted truncate text-center tracking-wide">
            {project.mockupUrlLabel ?? project.title.toLowerCase()}
          </div>
          <span className="text-[10px] uppercase tracking-[0.16em] text-subtle shrink-0 hidden sm:inline">
            {preview.label}
          </span>
        </div>
      )}

      {/* Authentic screenshot via next/image preserving original proportions and colours (zero overlays) */}
      {preview.src ? (
        size === "hero" || size === "modal" ? (
          <div className="relative w-full bg-charcoal overflow-hidden">
            <Image
              src={preview.src}
              alt={preview.alt ?? `${project.title} — ${preview.label}`}
              width={naturalW}
              height={naturalH}
              priority={priority}
              sizes={
                size === "hero"
                  ? "(max-width: 768px) 100vw, (max-width: 1440px) 92vw, 1320px"
                  : "(max-width: 768px) 96vw, 960px"
              }
              className="w-full h-auto block"
            />
          </div>
        ) : (
          <div
            className="relative overflow-hidden bg-charcoal w-full lg:flex-1"
            style={{ aspectRatio: `${naturalW} / ${naturalH}` }}
          >
            <Image
              src={preview.src}
              alt={preview.alt ?? `${project.title} — ${preview.label}`}
              fill
              priority={priority}
              sizes="(max-width: 1024px) 100vw, 760px"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
          </div>
        )
      ) : project.id === "accesslearn" ? (
        <AccessLearnConceptArt project={project} preview={preview} size={size} />
      ) : (
        <SatQueryConceptArt project={project} preview={preview} size={size} />
      )}
    </div>
  );
}
