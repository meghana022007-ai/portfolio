"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CINEMATIC_EASE, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const wordmarkParallaxRef = useRef<HTMLDivElement>(null);
  const wordmarkIntroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const parallaxEl = wordmarkParallaxRef.current;
    const introEl = wordmarkIntroRef.current;
    if (!parallaxEl || !introEl || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Layer 1 (inner): one-shot mount entrance reveal ONLY
      gsap.fromTo(
        introEl,
        { opacity: 0, y: 36, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          delay: 0.08,
          ease: "power3.out",
        }
      );

      // Layer 2 (outer): reversible ScrollTrigger parallax ONLY (explicit fromTo so it ALWAYS returns to opacity: 1 at top)
      gsap.fromTo(
        parallaxEl,
        { yPercent: 0, opacity: 1 },
        {
          yPercent: -22,
          opacity: 0.16,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        }
      );
    }, wordmarkParallaxRef);

    return () => ctx.revert();
  }, []);

  const scrollToProjects = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    const target = document.getElementById("projects");
    if (!target) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-24 pb-8 sm:pb-10 lg:pb-12 px-5 sm:px-8 lg:px-12"
    >
      {/* Subtle top-down ambient crimson atmosphere (z-0) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 55% at 50% 34%, rgba(110, 10, 18, 0.34) 0%, rgba(40, 5, 8, 0.18) 42%, rgba(5, 3, 4, 0) 76%)",
        }}
      />

      {/* Hairline subtle top coordinate row (z-20) */}
      <div className="relative z-[20] mx-auto w-full max-w-[1440px] flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-muted/85">
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55, ease: CINEMATIC_EASE }}
          className="inline-flex items-center gap-2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          {PORTFOLIO_DATA.identity.fullName}
        </motion.span>
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.62, ease: CINEMATIC_EASE }}
          className="hidden sm:inline-flex items-center gap-1.5"
        >
          <MapPin className="w-3 h-3 text-accent" aria-hidden="true" />
          {PORTFOLIO_DATA.identity.location}
        </motion.span>
      </div>

      {/* Oversized MEGHANA Typography BEHIND character (z-5) */}
      <div
        ref={wordmarkParallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[14%] sm:top-[13%] lg:top-[16%] z-[5] flex items-center justify-center px-2 select-none will-change-transform"
      >
        <div ref={wordmarkIntroRef} className="will-change-transform">
          <p
            className="font-editorial-display text-center uppercase text-ivory tracking-[-0.02em] leading-[0.84]"
            style={{
              fontSize: "clamp(5.2rem, 23vw, 22rem)",
              background:
                "linear-gradient(180deg, #EDE6DF 0%, #EDE6DF 56%, rgba(179, 32, 44, 0.72) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {PORTFOLIO_DATA.identity.firstName}
          </p>
        </div>
      </div>

      {/* Mobile / Tablet dedicated in-flow character portrait (< lg) overlapping MEGHANA */}
      <div className="relative z-[10] lg:hidden flex justify-center items-end mt-4 -mb-10 sm:-mb-12">
        <div
          className="relative flex justify-center"
          style={{
            height: "clamp(310px, 52svh, 520px)",
            aspectRatio: "941 / 1671",
          }}
        >
          {/* Ambient glow behind mobile portrait */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -inset-x-10 rounded-full -z-10"
            style={{
              background:
                "radial-gradient(ellipse at 54% 36%, rgba(179, 32, 44, 0.36) 0%, rgba(110, 10, 18, 0.22) 45%, transparent 72%)",
              filter: "blur(28px)",
            }}
          />
          <motion.img
            src="/character-cutout-v3.webp"
            alt="Portrait of Meghana N"
            width={941}
            height={1671}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.25, ease: CINEMATIC_EASE }}
            className="w-full h-full object-contain object-bottom select-none"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 72%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, #000 72%, transparent 100%)",
            }}
          />
        </div>
      </div>

      {/* Supporting copy + headline + CTAs (z-20) */}
      <div className="relative z-[20] mx-auto w-full max-w-[1440px] flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-6 lg:pt-0">
        {/* Left column: identity + headline + CTAs */}
        <div className="max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45, ease: CINEMATIC_EASE }}
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-muted mb-3.5"
          >
            {PORTFOLIO_DATA.identity.roles.map((role, idx) => (
              <span key={role} className="inline-flex items-center gap-2.5">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-accent">
                    /
                  </span>
                )}
                <span>{role}</span>
              </span>
            ))}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55, ease: CINEMATIC_EASE }}
            className="font-sans text-[clamp(2rem,4.1vw,3.35rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-ivory"
          >
            Building digital experiences{" "}
            <span className="font-expressive text-ivory font-bold">
              with purpose.
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.68, ease: CINEMATIC_EASE }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              href="#projects"
              onClick={scrollToProjects}
              className="px-6 py-3 rounded-full bg-crimson hover:bg-accent text-ivory text-sm font-medium tracking-wide shadow-[0_12px_32px_rgba(140,15,26,0.38)]"
            >
              <span>Explore my work</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              href={PORTFOLIO_DATA.contact.resumePath}
              download="Meghana-N-Resume.pdf"
              className="px-6 py-3 rounded-full border border-ivory/22 hover:border-ivory/50 bg-obsidian/55 backdrop-blur-md text-ivory text-sm font-medium tracking-wide hover:bg-ivory/8"
            >
              <span>Download resume</span>
              <ArrowUpRight className="w-4 h-4 text-accent" aria-hidden="true" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right column: concise editorial cue (desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.78, ease: CINEMATIC_EASE }}
          className="hidden lg:flex flex-col items-end text-right gap-3 max-w-xs"
        >
          <p className="text-xs leading-relaxed text-muted">
            B.E. Computer Science &amp; Engineering undergraduate crafting
            responsive, accessible, and security-minded web interfaces.
          </p>
          <div className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-muted">
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex text-accent"
            >
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </motion.span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
