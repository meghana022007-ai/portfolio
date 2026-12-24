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
      // Inner wrapper: one-shot mount entrance reveal only
      gsap.fromTo(
        introEl,
        { opacity: 0, y: 34, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.95,
          delay: 0.08,
          ease: "power3.out",
        }
      );

      // Outer wrapper: reversible scroll parallax with explicit fromTo opacity: 1
      gsap.fromTo(
        parallaxEl,
        { yPercent: 0, opacity: 1 },
        {
          yPercent: -20,
          opacity: 0.16,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.55,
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
      {/* Layered studio crimson atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 55% at 50% 34%, rgba(110, 10, 18, 0.36) 0%, rgba(40, 5, 8, 0.18) 42%, rgba(5, 3, 4, 0) 76%), radial-gradient(ellipse 40% 36% at 18% 82%, rgba(110, 10, 18, 0.14) 0%, transparent 72%)",
        }}
      />

      {/* Top coordinate row */}
      <div className="relative z-[20] mx-auto w-full max-w-[1440px] flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-muted/85">
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: CINEMATIC_EASE }}
          className="inline-flex items-center gap-2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          {PORTFOLIO_DATA.identity.fullName}
        </motion.span>
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.58, ease: CINEMATIC_EASE }}
          className="hidden sm:inline-flex items-center gap-1.5"
        >
          <MapPin className="w-3 h-3 text-accent" aria-hidden="true" />
          {PORTFOLIO_DATA.identity.location}
        </motion.span>
      </div>

      {/* Oversized MEGHANA display wordmark behind character (z-5) */}
      <div
        ref={wordmarkParallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[14%] sm:top-[13%] lg:top-[15%] z-[5] flex items-center justify-center px-3 select-none will-change-transform"
      >
        <div ref={wordmarkIntroRef} className="will-change-transform">
          <p
            className="font-editorial-display text-center uppercase tracking-[-0.02em] leading-[0.84]"
            style={{
              fontSize: "clamp(4.8rem, 20.5vw, 20.5rem)",
              background:
                "linear-gradient(180deg, #EDE6DF 0%, #EDE6DF 54%, rgba(179, 32, 44, 0.72) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {PORTFOLIO_DATA.identity.firstName}
          </p>
        </div>
      </div>

      {/* Mobile / Tablet dedicated in-flow portrait (< lg) overlapping MEGHANA */}
      <div className="relative z-[10] lg:hidden flex justify-center items-end mt-4 -mb-10 sm:-mb-12">
        <div
          className="relative flex justify-center"
          style={{
            height: "clamp(300px, 50svh, 500px)",
            aspectRatio: "941 / 1671",
          }}
        >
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
            transition={{ duration: 0.85, delay: 0.22, ease: CINEMATIC_EASE }}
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

      {/* Supporting copy, three-line manifesto headline, and CTAs (z-20) */}
      <div className="relative z-[20] mx-auto w-full max-w-[1440px] flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-6 lg:pt-0">
        {/* Left column */}
        <div className="max-w-lg lg:max-w-[30rem]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42, ease: CINEMATIC_EASE }}
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted mb-4"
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

          <h1 className="font-sans text-[clamp(1.75rem,3.3vw,2.75rem)] font-semibold tracking-[-0.03em] leading-[1.12] text-ivory">
            {PORTFOLIO_DATA.identity.heroStatements.map((line, idx) => (
              <motion.span
                key={line.lead}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.5 + idx * 0.08,
                  ease: CINEMATIC_EASE,
                }}
                className="block"
              >
                <span>{line.lead} </span>
                <span
                  className={
                    idx === 2
                      ? "font-expressive text-accent font-bold"
                      : "font-expressive text-ivory font-bold"
                  }
                >
                  {line.emphasis}
                </span>
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.76, ease: CINEMATIC_EASE }}
            className="mt-7 flex flex-wrap items-center gap-3"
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

        {/* Right column cue (desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.84, ease: CINEMATIC_EASE }}
          className="hidden lg:flex flex-col items-end text-right gap-3 max-w-[17rem]"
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
