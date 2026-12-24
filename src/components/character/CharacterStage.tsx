"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isTouchDevice, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Persistent desktop 2.5D character stage.
 * Three non-competing transform layers plus atmospheric depth sheen:
 *   1. scrollLayerRef  -> GSAP ScrollTrigger camera choreography (Hero -> About -> Skills -> Projects)
 *   2. introLayerRef   -> Brief mount emergence
 *   3. tiltLayerRef    -> Subtle cursor parallax & perspective depth
 */
export function CharacterStage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollLayerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const rimSheenRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const introLayerRef = useRef<HTMLDivElement>(null);
  const tiltLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const scrollLayer = scrollLayerRef.current;
      const glow = glowRef.current;
      const rimSheen = rimSheenRef.current;
      const shadow = shadowRef.current;
      const introLayer = introLayerRef.current;
      const tiltLayer = tiltLayerRef.current;
      if (!scrollLayer || !introLayer || !tiltLayer) return;

      const reduced = prefersReducedMotion();

      if (!reduced) {
        gsap.fromTo(
          introLayer,
          { opacity: 0, y: 24, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.0,
            delay: 0.24,
            ease: "power3.out",
          }
        );
      } else {
        gsap.set(introLayer, { opacity: 1, y: 0, scale: 1 });
      }

      // Base Hero state: balanced upper-body close-up centered across MEGHANA
      gsap.set(scrollLayer, {
        transformOrigin: "50% 16%",
        xPercent: 0,
        x: "0vw",
        y: "0vh",
        scale: 1.38,
        opacity: 1,
      });

      if (glow) {
        gsap.set(glow, {
          x: "0vw",
          y: "-4vh",
          scale: 1.15,
          opacity: 0.72,
        });
      }

      if (rimSheen) {
        gsap.set(rimSheen, {
          x: "0vw",
          y: "0vh",
          opacity: 0.42,
        });
      }

      if (shadow) {
        gsap.set(shadow, { opacity: 0, scale: 0.85 });
      }

      if (!reduced) {
        const heroToAbout = gsap.timeline({
          scrollTrigger: {
            trigger: "#about",
            start: "top bottom",
            end: "top 18%",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        heroToAbout
          .fromTo(
            scrollLayer,
            { x: "0vw", y: "0vh", scale: 1.38, opacity: 1 },
            {
              x: "-26vw",
              y: "2vh",
              scale: 0.93,
              opacity: 1,
              ease: "power2.inOut",
            },
            0
          )
          .fromTo(
            glow,
            { x: "0vw", y: "-4vh", scale: 1.15, opacity: 0.72 },
            {
              x: "-26vw",
              y: "4vh",
              scale: 0.92,
              opacity: 0.54,
              ease: "power2.inOut",
            },
            0
          )
          .fromTo(
            rimSheen,
            { x: "0vw", opacity: 0.42 },
            { x: "-20vw", opacity: 0.24, ease: "power2.inOut" },
            0
          )
          .fromTo(
            shadow,
            { opacity: 0, scale: 0.85 },
            { opacity: 0.82, scale: 1, ease: "power2.out" },
            0.25
          );

        const aboutToSkills = gsap.timeline({
          scrollTrigger: {
            trigger: "#skills",
            start: "top bottom",
            end: "top 22%",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        aboutToSkills
          .fromTo(
            scrollLayer,
            { x: "-26vw", y: "2vh", scale: 0.93, opacity: 1 },
            {
              x: "31vw",
              y: "5vh",
              scale: 0.82,
              opacity: 0.44,
              ease: "power2.inOut",
              immediateRender: false,
            },
            0
          )
          .fromTo(
            glow,
            { x: "-26vw", y: "4vh", scale: 0.92, opacity: 0.54 },
            {
              x: "31vw",
              y: "8vh",
              scale: 0.85,
              opacity: 0.36,
              ease: "power2.inOut",
              immediateRender: false,
            },
            0
          )
          .fromTo(
            rimSheen,
            { x: "-20vw", opacity: 0.24 },
            {
              x: "26vw",
              opacity: 0.18,
              ease: "power2.inOut",
              immediateRender: false,
            },
            0
          )
          .fromTo(
            shadow,
            { opacity: 0.82 },
            { opacity: 0.2, ease: "power2.out", immediateRender: false },
            0
          );

        const skillsToProjects = gsap.timeline({
          scrollTrigger: {
            trigger: "#projects",
            start: "top 95%",
            end: "top 34%",
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });

        skillsToProjects
          .fromTo(
            scrollLayer,
            { opacity: 0.44, scale: 0.82, y: "5vh" },
            {
              opacity: 0,
              scale: 0.75,
              y: "-3vh",
              ease: "power2.in",
              immediateRender: false,
            },
            0
          )
          .fromTo(
            glow,
            { opacity: 0.36 },
            { opacity: 0, ease: "power2.in", immediateRender: false },
            0
          )
          .fromTo(
            rimSheen,
            { opacity: 0.18 },
            { opacity: 0, ease: "power2.in", immediateRender: false },
            0
          )
          .fromTo(
            shadow,
            { opacity: 0.2 },
            { opacity: 0, ease: "power2.in", immediateRender: false },
            0
          );
      } else {
        ScrollTrigger.create({
          trigger: "#about",
          start: "top 60%",
          onEnter: () => gsap.set(scrollLayer, { opacity: 0 }),
          onLeaveBack: () => gsap.set(scrollLayer, { opacity: 1 }),
        });
      }

      // Subtle cursor-responsive parallax & gentle counter-parallax ambient light
      let cleanupMouse: (() => void) | undefined;
      if (!reduced && !isTouchDevice()) {
        const qX = gsap.quickTo(tiltLayer, "x", {
          duration: 0.85,
          ease: "power3.out",
        });
        const qY = gsap.quickTo(tiltLayer, "y", {
          duration: 0.85,
          ease: "power3.out",
        });
        const qRotY = gsap.quickTo(tiltLayer, "rotateY", {
          duration: 0.95,
          ease: "power3.out",
        });
        const qRotX = gsap.quickTo(tiltLayer, "rotateX", {
          duration: 0.95,
          ease: "power3.out",
        });
        const qGlowX = glow
          ? gsap.quickTo(glow, "marginLeft", {
              duration: 1.15,
              ease: "power3.out",
            })
          : null;
        const qSheenX = rimSheen
          ? gsap.quickTo(rimSheen, "marginLeft", {
              duration: 1.25,
              ease: "power3.out",
            })
          : null;

        const onMove = (e: MouseEvent) => {
          const nx = (e.clientX / window.innerWidth - 0.5) * 2;
          const ny = (e.clientY / window.innerHeight - 0.5) * 2;
          qX(nx * 11);
          qY(ny * 6);
          qRotY(nx * 2.4);
          qRotX(-ny * 1.6);
          if (qGlowX) qGlowX(nx * 22);
          if (qSheenX) qSheenX(-nx * 18);
        };

        const onLeave = () => {
          qX(0);
          qY(0);
          qRotY(0);
          qRotX(0);
          if (qGlowX) qGlowX(0);
          if (qSheenX) qSheenX(0);
        };

        window.addEventListener("mousemove", onMove, { passive: true });
        document.addEventListener("mouseleave", onLeave);
        cleanupMouse = () => {
          window.removeEventListener("mousemove", onMove);
          document.removeEventListener("mouseleave", onLeave);
        };
      }

      return () => {
        cleanupMouse?.();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[10] hidden lg:flex items-end justify-center overflow-hidden"
      style={{ perspective: "1500px" }}
    >
      {/* Dynamic primary crimson backlight synced to character choreography */}
      <div
        ref={glowRef}
        className="absolute bottom-[10vh] w-[580px] h-[720px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse at 54% 38%, rgba(179, 32, 44, 0.34) 0%, rgba(110, 10, 18, 0.22) 38%, rgba(5, 3, 4, 0) 72%)",
          filter: "blur(46px)",
        }}
      />

      {/* Counter-parallax soft oxblood rim sheen for subtle depth */}
      <div
        ref={rimSheenRef}
        className="absolute bottom-[18vh] w-[420px] h-[480px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 65% 32%, rgba(179, 32, 44, 0.22) 0%, transparent 68%)",
          filter: "blur(58px)",
        }}
      />

      {/* Scroll-choreographed wrapper */}
      <div
        ref={scrollLayerRef}
        className="relative flex flex-col items-center justify-end will-change-transform"
        style={{
          height: "88svh",
          aspectRatio: "941 / 1671",
          maxHeight: "940px",
        }}
      >
        {/* Floor contact shadow */}
        <div
          ref={shadowRef}
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[56%] h-7 rounded-[100%] will-change-transform"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0, 0, 0, 0.85) 0%, rgba(5, 3, 4, 0.45) 55%, transparent 100%)",
            filter: "blur(7px)",
          }}
        />

        {/* Intro reveal layer */}
        <div
          ref={introLayerRef}
          className="relative w-full h-full will-change-transform"
        >
          {/* Cursor parallax / perspective tilt layer */}
          <div
            ref={tiltLayerRef}
            className="relative w-full h-full will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/character-cutout-v3.webp"
              alt=""
              width={941}
              height={1671}
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-contain object-bottom select-none"
            />
          </div>
        </div>
      </div>

      {/* Smooth bottom atmosphere vignette melting close-up into #050304 */}
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background:
            "linear-gradient(to top, rgba(5, 3, 4, 0.9) 0%, rgba(5, 3, 4, 0.34) 44%, transparent 100%)",
        }}
      />
    </div>
  );
}
