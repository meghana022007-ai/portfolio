"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isTouchDevice, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Persistent desktop 2.5D character stage.
 * - Supersampled portrait sizing (scales DOWN from 1.0 -> 0.72 -> 0.62) so
 *   Chrome never upscales a rasterized GPU bitmap (razor-sharp shoulders, hair & suit).
 * - Hard visibility gate past #projects so no ghost duplicate ever appears behind
 *   Projects, Experience, Education, or Contact — even on direct anchor jumps.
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
      const root = rootRef.current;
      const scrollLayer = scrollLayerRef.current;
      const glow = glowRef.current;
      const rimSheen = rimSheenRef.current;
      const shadow = shadowRef.current;
      const introLayer = introLayerRef.current;
      const tiltLayer = tiltLayerRef.current;
      if (!root || !scrollLayer || !introLayer || !tiltLayer) return;

      const reduced = prefersReducedMotion();

      // Supersampled base Hero state: scale 1.0 (NO GPU upscale blur!)
      gsap.set(root, { autoAlpha: 1 });
      gsap.set(scrollLayer, {
        transformOrigin: "50% 14%",
        xPercent: 0,
        x: "0vw",
        y: "0vh",
        scale: 1,
        opacity: 1,
      });

      if (!reduced) {
        gsap.fromTo(
          introLayer,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            delay: 0.2,
            ease: "power3.out",
          }
        );
      } else {
        gsap.set(introLayer, { opacity: 1, y: 0 });
      }

      if (glow) {
        gsap.set(glow, {
          x: "0vw",
          y: "-4vh",
          scale: 1.1,
          opacity: 0.85,
        });
      }

      if (rimSheen) {
        gsap.set(rimSheen, {
          x: "0vw",
          y: "0vh",
          opacity: 0.65,
        });
      }

      if (shadow) {
        gsap.set(shadow, { opacity: 0, scale: 0.85 });
      }

      if (!reduced) {
        // 1. Hero -> About: pull back cleanly to full-body on the left (1.0 -> 0.72)
        const heroToAbout = gsap.timeline({
          scrollTrigger: {
            trigger: "#about",
            start: "top bottom",
            end: "top 18%",
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });

        heroToAbout
          .fromTo(
            scrollLayer,
            { x: "0vw", y: "0vh", scale: 1, opacity: 1 },
            {
              x: "-26vw",
              y: "-4vh",
              scale: 0.72,
              opacity: 1,
              ease: "power2.inOut",
            },
            0
          )
          .fromTo(
            glow,
            { x: "0vw", y: "-4vh", scale: 1.1, opacity: 0.85 },
            {
              x: "-26vw",
              y: "4vh",
              scale: 0.88,
              opacity: 0.65,
              ease: "power2.inOut",
            },
            0
          )
          .fromTo(
            rimSheen,
            { x: "0vw", opacity: 0.65 },
            { x: "-20vw", opacity: 0.35, ease: "power2.inOut" },
            0
          )
          .fromTo(
            shadow,
            { opacity: 0, scale: 0.85 },
            { opacity: 0.8, scale: 1, ease: "power2.out" },
            0.25
          );

        // 2. About -> Skills: glide subtly to right anchor (0.72 -> 0.62)
        const aboutToSkills = gsap.timeline({
          scrollTrigger: {
            trigger: "#skills",
            start: "top bottom",
            end: "top 22%",
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });

        aboutToSkills
          .fromTo(
            scrollLayer,
            { x: "-26vw", y: "-4vh", scale: 0.72, opacity: 1 },
            {
              x: "31vw",
              y: "0vh",
              scale: 0.62,
              opacity: 0.42,
              ease: "power2.inOut",
              immediateRender: false,
            },
            0
          )
          .fromTo(
            glow,
            { x: "-26vw", y: "4vh", scale: 0.88, opacity: 0.65 },
            {
              x: "31vw",
              y: "8vh",
              scale: 0.8,
              opacity: 0.4,
              ease: "power2.inOut",
              immediateRender: false,
            },
            0
          )
          .fromTo(
            rimSheen,
            { x: "-20vw", opacity: 0.35 },
            {
              x: "26vw",
              opacity: 0.22,
              ease: "power2.inOut",
              immediateRender: false,
            },
            0
          )
          .fromTo(
            shadow,
            { opacity: 0.8 },
            { opacity: 0.16, ease: "power2.out", immediateRender: false },
            0
          );

        // 3. Skills -> Projects: fade gracefully to 0
        const skillsToProjects = gsap.timeline({
          scrollTrigger: {
            trigger: "#projects",
            start: "top 95%",
            end: "top 38%",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        });

        skillsToProjects
          .fromTo(
            scrollLayer,
            { opacity: 0.42, scale: 0.62, y: "0vh" },
            {
              opacity: 0,
              scale: 0.56,
              y: "-4vh",
              ease: "power2.in",
              immediateRender: false,
            },
            0
          )
          .fromTo(
            glow,
            { opacity: 0.4 },
            { opacity: 0, ease: "power2.in", immediateRender: false },
            0
          )
          .fromTo(
            rimSheen,
            { opacity: 0.22 },
            { opacity: 0, ease: "power2.in", immediateRender: false },
            0
          )
          .fromTo(
            shadow,
            { opacity: 0.16 },
            { opacity: 0, ease: "power2.in", immediateRender: false },
            0
          );

        // Hard visibility gate so direct anchor jumps to #projects / #experience / #contact
        // NEVER leave a ghost portrait visible behind lower sections!
        const projectsGate = ScrollTrigger.create({
          trigger: "#projects",
          start: "top 36%",
          end: "max",
          onEnter: () => gsap.set(root, { autoAlpha: 0 }),
          onLeaveBack: () => gsap.set(root, { autoAlpha: 1 }),
          onRefresh: (self) => {
            gsap.set(root, { autoAlpha: self.progress > 0 ? 0 : 1 });
          },
        });

        // Initial check in case page loads mid-scroll or reverse-scrolls to top
        const syncInitialVisibility = () => {
          const proj = document.getElementById("projects");
          if (!proj) return;
          const top = proj.getBoundingClientRect().top;
          if (top <= window.innerHeight * 0.36) {
            gsap.set(root, { autoAlpha: 0 });
          } else {
            gsap.set(root, { autoAlpha: 1 });
            if (window.scrollY <= 30) {
              gsap.set(scrollLayer, { opacity: 1, x: "0vw", y: "0vh", scale: 1 });
            }
          }
        };
        syncInitialVisibility();
        window.addEventListener("scroll", syncInitialVisibility, {
          passive: true,
        });

        const origCleanup = () => {
          projectsGate.kill();
          window.removeEventListener("scroll", syncInitialVisibility);
        };

        // Cursor-responsive parallax & subtle tilt (uses single smooth GPU transform, zero quickTo rotateX/Y warnings)
        let cleanupMouse: (() => void) | undefined;
        if (!isTouchDevice()) {
          let targetX = 0, targetY = 0, targetRY = 0, targetRX = 0;
          let curX = 0, curY = 0, curRY = 0, curRX = 0;
          let rafId = 0;

          const qGlowX = glow
            ? gsap.quickTo(glow, "marginLeft", {
                duration: 1.1,
                ease: "power3.out",
              })
            : null;
          const qSheenX = rimSheen
            ? gsap.quickTo(rimSheen, "marginLeft", {
                duration: 1.2,
                ease: "power3.out",
              })
            : null;

          const renderTilt = () => {
            curX += (targetX - curX) * 0.08;
            curY += (targetY - curY) * 0.08;
            curRY += (targetRY - curRY) * 0.08;
            curRX += (targetRX - curRX) * 0.08;

            tiltLayer.style.transform = `perspective(1400px) translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) rotateY(${curRY.toFixed(2)}deg) rotateX(${curRX.toFixed(2)}deg)`;

            const stillMoving =
              Math.abs(targetX - curX) > 0.05 ||
              Math.abs(targetY - curY) > 0.05 ||
              Math.abs(targetRY - curRY) > 0.02 ||
              Math.abs(targetRX - curRX) > 0.02;

            if (stillMoving) {
              rafId = window.requestAnimationFrame(renderTilt);
            } else {
              rafId = 0;
            }
          };

          const kick = () => {
            if (!rafId) rafId = window.requestAnimationFrame(renderTilt);
          };

          const onMove = (e: MouseEvent) => {
            const nx = (e.clientX / window.innerWidth - 0.5) * 2;
            const ny = (e.clientY / window.innerHeight - 0.5) * 2;
            targetX = nx * 10;
            targetY = ny * 5;
            targetRY = nx * 2.1;
            targetRX = -ny * 1.4;
            kick();
            if (qGlowX) qGlowX(nx * 20);
            if (qSheenX) qSheenX(-nx * 16);
          };

          const onLeave = () => {
            targetX = 0;
            targetY = 0;
            targetRY = 0;
            targetRX = 0;
            kick();
            if (qGlowX) qGlowX(0);
            if (qSheenX) qSheenX(0);
          };

          window.addEventListener("mousemove", onMove, { passive: true });
          document.addEventListener("mouseleave", onLeave);
          cleanupMouse = () => {
            if (rafId) window.cancelAnimationFrame(rafId);
            window.removeEventListener("mousemove", onMove);
            document.removeEventListener("mouseleave", onLeave);
          };
        }

        return () => {
          origCleanup();
          cleanupMouse?.();
        };
      } else {
        ScrollTrigger.create({
          trigger: "#about",
          start: "top 60%",
          onEnter: () => gsap.set(root, { autoAlpha: 0 }),
          onLeaveBack: () => gsap.set(root, { autoAlpha: 1 }),
        });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[10] hidden lg:flex items-start justify-center overflow-hidden pt-[11svh]"
      style={{ perspective: "1500px" }}
    >
      {/* Subtle desaturated lavender ambient backlight */}
      <div
        ref={glowRef}
        className="absolute bottom-[10vh] w-[580px] h-[720px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse at 54% 38%, rgba(169, 155, 203, 0.14) 0%, rgba(41, 37, 54, 0.24) 40%, rgba(17, 17, 22, 0) 74%)",
          filter: "blur(52px)",
        }}
      />

      {/* Counter-parallax subtle lavender sheen for 2.5D studio depth */}
      <div
        ref={rimSheenRef}
        className="absolute bottom-[18vh] w-[420px] h-[480px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 65% 32%, rgba(169, 155, 203, 0.11) 0%, transparent 70%)",
          filter: "blur(62px)",
        }}
      />

      {/* Supersampled scroll-choreographed wrapper (1.0 -> 0.72 -> 0.62, NEVER upscaled!) */}
      <div
        ref={scrollLayerRef}
        className="relative flex flex-col items-center justify-start"
        style={{
          height: "118svh",
          aspectRatio: "941 / 1671",
          maxHeight: "1260px",
        }}
      >
        {/* Floor contact shadow */}
        <div
          ref={shadowRef}
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[56%] h-7 rounded-[100%]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(6, 5, 10, 0.85) 0%, rgba(17, 17, 22, 0.42) 55%, transparent 100%)",
            filter: "blur(7px)",
          }}
        />

        {/* Intro reveal layer */}
        <div ref={introLayerRef} className="relative w-full h-full">
          {/* Subtle cursor parallax layer (no preserve-3d bitmap blur) */}
          <div ref={tiltLayerRef} className="relative w-full h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/character-cutout-v5.webp"
              alt=""
              width={941}
              height={1671}
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-contain object-top select-none"
            />
          </div>
        </div>
      </div>

      {/* Smooth bottom atmosphere vignette melting close-up into #111116 */}
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background:
            "linear-gradient(to top, rgba(17, 17, 22, 0.92) 0%, rgba(17, 17, 22, 0.34) 45%, transparent 100%)",
        }}
      />
    </div>
  );
}
