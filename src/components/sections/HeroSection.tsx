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
  const sectionRef = useRef<HTMLElement>(null);
  const wordmarkParallaxRef = useRef<HTMLDivElement>(null);
  const wordmarkIntroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const parallaxEl = wordmarkParallaxRef.current;
    const introEl = wordmarkIntroRef.current;
    if (!sectionEl || !parallaxEl || !introEl || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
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

      gsap.fromTo(
        parallaxEl,
        { yPercent: 0, opacity: 1 },
        {
          yPercent: -20,
          opacity: 0.16,
          ease: "none",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top top",
            end: "bottom top",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        }
      );
    }, sectionRef);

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
      ref={sectionRef}
      id="hero"
      aria-label="Introduction"
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-24 pb-8 sm:pb-10 lg:pb-12 px-5 sm:px-8 lg:px-12"
    >
      {/* Subtle layered lavender atmospheric lighting over charcoal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 55% at 50% 34%, rgba(169, 155, 203, 0.12) 0%, rgba(28, 25, 40, 0.42) 44%, rgba(17, 17, 22, 0) 78%), radial-gradient(ellipse 40% 36% at 18% 82%, rgba(169, 155, 203, 0.06) 0%, transparent 72%)",
        }}
      />

      {/* Top coordinate row */}
      <div className="relative z-[20] mx-auto w-full max-w-[1440px] flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-muted/90">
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
                "linear-gradient(180deg, #F5F3FA 0%, #F5F3FA 56%, rgba(169, 155, 203, 0.58) 100%)",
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
                "radial-gradient(ellipse at 54% 36%, rgba(169, 155, 203, 0.16) 0%, rgba(41, 37, 54, 0.25) 48%, transparent 74%)",
              filter: "blur(30px)",
            }}
          />
          <motion.img
            src="/character-cutout-v5.webp"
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

      {/* Natural first-person hero copy & CTAs (z-20) */}
      <div className="relative z-[20] mx-auto w-full max-w-[1440px] flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-6 lg:pt-0">
        {/* Left column */}
        <div className="max-w-lg lg:max-w-[30rem]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42, ease: CINEMATIC_EASE }}
            className="text-xs font-medium tracking-[0.14em] uppercase text-accent mb-3"
          >
            {PORTFOLIO_DATA.identity.heroIdentity}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.52, ease: CINEMATIC_EASE }}
            className="font-sans text-[clamp(2rem,3.8vw,3.1rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-ink"
          >
            Hi, I&apos;m{" "}
            <span className="font-expressive text-ink font-bold">
              Meghana.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.62, ease: CINEMATIC_EASE }}
            className="mt-4 text-sm sm:text-[15px] leading-relaxed text-muted max-w-[27rem]"
          >
            {PORTFOLIO_DATA.identity.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.74, ease: CINEMATIC_EASE }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              href="#projects"
              onClick={scrollToProjects}
              className="px-6 py-3 rounded-full bg-accent hover:bg-accent-hover text-charcoal text-sm font-semibold tracking-wide shadow-[0_10px_28px_rgba(169,155,203,0.18)]"
            >
              <span>Explore my work</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              href={PORTFOLIO_DATA.contact.resumePath}
              download="Meghana-N-Resume.pdf"
              className="px-6 py-3 rounded-full border border-hairline hover:border-accent/45 bg-surface/65 backdrop-blur-md text-ink text-sm font-medium tracking-wide hover:bg-card/80"
            >
              <span>View résumé</span>
              <ArrowUpRight className="w-4 h-4 text-accent" aria-hidden="true" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right column cue (desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.84, ease: CINEMATIC_EASE }}
          className="hidden lg:flex flex-col items-end text-right gap-3 max-w-[16rem]"
        >
          <p className="text-xs leading-relaxed text-muted">
            B.E. Computer Science &amp; Engineering undergraduate based in{" "}
            {PORTFOLIO_DATA.identity.location}.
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
