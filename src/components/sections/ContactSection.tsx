"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CINEMATIC_EASE, isTouchDevice, prefersReducedMotion, REVEAL_VIEWPORT } from "@/lib/motion";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = portraitRef.current;
    if (!el || prefersReducedMotion() || isTouchDevice()) return;

    const qX = gsap.quickTo(el, "x", { duration: 0.75, ease: "power3.out" });
    const qY = gsap.quickTo(el, "y", { duration: 0.75, ease: "power3.out" });
    const qRotY = gsap.quickTo(el, "rotateY", {
      duration: 0.85,
      ease: "power3.out",
    });

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      qX(nx * 10);
      qY(ny * 6);
      qRotY(nx * 2.8);
    };
    const onLeave = () => {
      qX(0);
      qY(0);
      qRotY(0);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: let mailto still work cleanly
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative z-[20] w-full pt-24 sm:pt-32 lg:pt-36 pb-16 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Dramatic closing oxblood radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 62% 58% at 74% 62%, rgba(140, 15, 26, 0.30) 0%, rgba(110, 10, 18, 0.14) 42%, rgba(5, 3, 4, 0) 76%)",
        }}
      />

      <div
        aria-hidden="true"
        className="relative z-10 mx-auto max-w-[1440px] border-t border-ivory/10 mb-16 sm:mb-20"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
        {/* Left: Oversized headline + verified contact actions */}
        <div className="lg:col-span-7">
          <SectionLabel index="06" label="Contact" />

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
            className="mt-6 font-editorial-display text-[clamp(3.1rem,7.2vw,6.8rem)] uppercase text-ivory leading-[0.9]"
          >
            Let&apos;s build something{" "}
            <span className="font-expressive normal-case text-accent tracking-normal">
              meaningful.
            </span>
          </motion.h2>

          <p className="mt-6 text-base text-muted leading-relaxed max-w-lg">
            {PORTFOLIO_DATA.contact.availabilityNote}
          </p>

          {/* Primary email bar */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.65, delay: 0.1, ease: CINEMATIC_EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              href={`mailto:${PORTFOLIO_DATA.contact.email}`}
              className="px-6 py-3.5 rounded-full bg-crimson hover:bg-accent text-ivory text-sm font-medium tracking-wide shadow-[0_14px_34px_rgba(140,15,26,0.38)]"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{PORTFOLIO_DATA.contact.email}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-ivory/20 hover:border-ivory/45 bg-surface/65 text-ivory text-sm font-medium transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-muted" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </motion.div>

          {/* Verified links grid */}
          <div className="mt-10 pt-8 border-t border-ivory/12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
            <a
              href={PORTFOLIO_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 rounded-2xl border border-ivory/12 hover:border-accent/50 bg-surface/50 hover:bg-surface-elevated transition-all"
            >
              <div className="flex items-center gap-3">
                <Linkedin className="w-4 h-4 text-accent" aria-hidden="true" />
                <span className="text-sm font-medium text-ivory">LinkedIn</span>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-muted group-hover:text-ivory group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                aria-hidden="true"
              />
            </a>

            <a
              href={PORTFOLIO_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 rounded-2xl border border-ivory/12 hover:border-accent/50 bg-surface/50 hover:bg-surface-elevated transition-all"
            >
              <div className="flex items-center gap-3">
                <Github className="w-4 h-4 text-accent" aria-hidden="true" />
                <span className="text-sm font-medium text-ivory">GitHub</span>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-muted group-hover:text-ivory group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                aria-hidden="true"
              />
            </a>

            <a
              href={PORTFOLIO_DATA.contact.resumePath}
              download="Meghana-N-Resume.pdf"
              className="group flex items-center justify-between p-4 rounded-2xl border border-ivory/12 hover:border-accent/50 bg-surface/50 hover:bg-surface-elevated transition-all"
            >
              <div className="flex items-center gap-3">
                <FileDown className="w-4 h-4 text-accent" aria-hidden="true" />
                <span className="text-sm font-medium text-ivory">Resume</span>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-muted group-hover:text-ivory group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Right: Refined full-body character composition */}
        <div
          className="lg:col-span-5 relative flex justify-center lg:justify-end items-end"
          style={{ perspective: "1200px" }}
        >
          {/* Ambient halo behind full-body closing portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 w-[340px] sm:w-[400px] h-[520px] rounded-full"
            style={{
              background:
                "radial-gradient(ellipse at 54% 40%, rgba(179, 32, 44, 0.34) 0%, rgba(110, 10, 18, 0.22) 42%, transparent 72%)",
              filter: "blur(36px)",
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.85, ease: CINEMATIC_EASE }}
            className="relative flex flex-col items-center"
            style={{
              height: "clamp(380px, 68svh, 660px)",
              aspectRatio: "941 / 1671",
            }}
          >
            {/* Grounded floor contact shadow */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[58%] h-6 rounded-[100%]"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(0, 0, 0, 0.88) 0%, rgba(5, 3, 4, 0.4) 55%, transparent 100%)",
                filter: "blur(6px)",
              }}
            />

            <div
              ref={portraitRef}
              className="relative w-full h-full will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/character-cutout-v3.webp"
                alt="Full-body studio portrait of Meghana N"
                width={941}
                height={1671}
                loading="lazy"
                className="w-full h-full object-contain object-bottom select-none"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
