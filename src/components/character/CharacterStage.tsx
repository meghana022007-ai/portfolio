"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isTouchDevice, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Desktop Hero character stage.
 * Strictly bounded to the Hero section — exits smoothly as Hero scrolls out
 * so it NEVER overlaps About, Skills, Projects, or Contact and NEVER duplicates
 * About's dedicated section-bounded sticky portrait.
 */
export function CharacterStage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollLayerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const rimSheenRef = useRef<HTMLDivElement>(null);
  const bottomVignetteRef = useRef<HTMLDivElement>(null);
  const introLayerRef = useRef<HTMLDivElement>(null);
  const tiltLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const root = rootRef.current;
      const scrollLayer = scrollLayerRef.current;
      const glow = glowRef.current;
      const rimSheen = rimSheenRef.current;
      const bottomVignette = bottomVignetteRef.current;
      const introLayer = introLayerRef.current;
      const tiltLayer = tiltLayerRef.current;
      if (!root || !scrollLayer || !introLayer || !tiltLayer) return;

      const heroEl = document.getElementById("hero");
      const reduced = prefersReducedMotion();

      gsap.set(root, { autoAlpha: 1 });
      gsap.set(scrollLayer, {
        transformOrigin: "50% 14%",
        x: "0vw",
        y: "0vh",
        scale: 1,
        opacity: 1,
      });

      if (!reduced) {
        gsap.fromTo(
          introLayer,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay: 0.34,
            ease: "power3.out",
          }
        );
      } else {
        gsap.set(introLayer, { opacity: 1, y: 0 });
      }

      if (glow) {
        gsap.set(glow, { opacity: 0.88 });
      }

      if (rimSheen) {
        gsap.set(rimSheen, { opacity: 0.6 });
      }

      if (bottomVignette) {
        gsap.set(bottomVignette, { opacity: 1 });
      }

      let isHidden = false;
      let syncRafId = 0;

      const applyVisibility = () => {
        syncRafId = 0;
        if (!heroEl) return;
        const rect = heroEl.getBoundingClientRect();
        // Hard hide once Hero leaves the upper 18% of the viewport
        const shouldHide = rect.bottom <= window.innerHeight * 0.18;
        if (shouldHide !== isHidden) {
          isHidden = shouldHide;
          gsap.set(root, { autoAlpha: shouldHide ? 0 : 1 });
        }
        if (!shouldHide && window.scrollY <= 24) {
          gsap.set(scrollLayer, { opacity: 1, y: "0vh", scale: 1 });
          if (glow) gsap.set(glow, { opacity: 0.88 });
          if (rimSheen) gsap.set(rimSheen, { opacity: 0.6 });
          if (bottomVignette) gsap.set(bottomVignette, { opacity: 1 });
        }
      };

      const syncVisibility = () => {
        if (!syncRafId) {
          syncRafId = window.requestAnimationFrame(applyVisibility);
        }
      };

      let heroExit: gsap.core.Timeline | undefined;
      let heroGate: ScrollTrigger | undefined;

      if (!reduced && heroEl) {
        heroExit = gsap.timeline({
          scrollTrigger: {
            trigger: heroEl,
            start: "top top",
            end: "bottom 18%",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        });

        heroExit
          .fromTo(
            scrollLayer,
            { y: "0vh", scale: 1, opacity: 1 },
            {
              y: "-6vh",
              scale: 0.94,
              opacity: 0,
              ease: "power2.in",
            },
            0.32
          );
        if (glow) {
          heroExit.fromTo(
            glow,
            { opacity: 0.88 },
            { opacity: 0, ease: "power2.in" },
            0.25
          );
        }
        if (rimSheen) {
          heroExit.fromTo(
            rimSheen,
            { opacity: 0.6 },
            { opacity: 0, ease: "power2.in" },
            0.25
          );
        }
        if (bottomVignette) {
          heroExit.fromTo(
            bottomVignette,
            { opacity: 1 },
            { opacity: 0, ease: "power2.in" },
            0.25
          );
        }

        heroGate = ScrollTrigger.create({
          trigger: heroEl,
          start: "bottom 18%",
          end: "max",
          onEnter: () => gsap.set(root, { autoAlpha: 0 }),
          onLeaveBack: () => gsap.set(root, { autoAlpha: 1 }),
          onRefresh: (self) => {
            gsap.set(root, { autoAlpha: self.progress > 0 ? 0 : 1 });
          },
        });
      } else if (heroEl) {
        heroGate = ScrollTrigger.create({
          trigger: heroEl,
          start: "bottom 55%",
          end: "max",
          onEnter: () => gsap.set(root, { autoAlpha: 0 }),
          onLeaveBack: () => gsap.set(root, { autoAlpha: 1 }),
        });
      }

      applyVisibility();
      window.addEventListener("scroll", syncVisibility, { passive: true });

      // Smooth rAF cursor parallax strictly for Hero (zero quickTo rotate warnings)
      let cleanupMouse: (() => void) | undefined;
      if (!reduced && !isTouchDevice()) {
        let targetX = 0,
          targetY = 0,
          targetRY = 0,
          targetRX = 0;
        let curX = 0,
          curY = 0,
          curRY = 0,
          curRX = 0;
        let rafId = 0;

        // GPU-composited x transform (eliminates layout/paint thrashing from marginLeft)
        const qGlowX = glow
          ? gsap.quickTo(glow, "x", {
              duration: 1.05,
              ease: "power3.out",
            })
          : null;
        const qSheenX = rimSheen
          ? gsap.quickTo(rimSheen, "x", {
              duration: 1.15,
              ease: "power3.out",
            })
          : null;

        const renderTilt = () => {
          curX += (targetX - curX) * 0.08;
          curY += (targetY - curY) * 0.08;
          curRY += (targetRY - curRY) * 0.08;
          curRX += (targetRX - curRX) * 0.08;

          tiltLayer.style.transform = `perspective(1400px) translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) rotateY(${curRY.toFixed(2)}deg) rotateX(${curRX.toFixed(2)}deg)`;

          const moving =
            Math.abs(targetX - curX) > 0.05 ||
            Math.abs(targetY - curY) > 0.05 ||
            Math.abs(targetRY - curRY) > 0.02 ||
            Math.abs(targetRX - curRX) > 0.02;
          rafId = moving ? window.requestAnimationFrame(renderTilt) : 0;
        };

        const onMove = (e: MouseEvent) => {
          const nx = (e.clientX / window.innerWidth - 0.5) * 2;
          const ny = (e.clientY / window.innerHeight - 0.5) * 2;
          targetX = nx * 9;
          targetY = ny * 4;
          targetRY = nx * 1.9;
          targetRX = -ny * 1.2;
          if (!rafId) rafId = window.requestAnimationFrame(renderTilt);
          if (qGlowX) qGlowX(nx * 18);
          if (qSheenX) qSheenX(-nx * 14);
        };

        const onLeave = () => {
          targetX = 0;
          targetY = 0;
          targetRY = 0;
          targetRX = 0;
          if (!rafId) rafId = window.requestAnimationFrame(renderTilt);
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
        if (syncRafId) window.cancelAnimationFrame(syncRafId);
        heroExit?.scrollTrigger?.kill();
        heroExit?.kill();
        heroGate?.kill();
        window.removeEventListener("scroll", syncVisibility);
        cleanupMouse?.();
      };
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
      {/* Subtle desaturated lavender ambient backlight separating black blazer from #101014 */}
      <div
        ref={glowRef}
        className="absolute bottom-[10vh] w-[600px] h-[740px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse at 52% 38%, rgba(180, 164, 213, 0.16) 0%, rgba(35, 33, 45, 0.28) 42%, rgba(16, 16, 20, 0) 74%)",
          filter: "blur(54px)",
        }}
      />

      {/* Counter-parallax subtle lavender sheen for 2.5D studio depth */}
      <div
        ref={rimSheenRef}
        className="absolute bottom-[18vh] w-[420px] h-[480px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 65% 32%, rgba(180, 164, 213, 0.1) 0%, transparent 70%)",
          filter: "blur(62px)",
        }}
      />

      {/* Supersampled Hero portrait wrapper */}
      <div
        ref={scrollLayerRef}
        className="relative flex flex-col items-center justify-start"
        style={{
          height: "118svh",
          aspectRatio: "941 / 1671",
          maxHeight: "1260px",
        }}
      >
        <div ref={introLayerRef} className="relative w-full h-full">
          <div ref={tiltLayerRef} className="relative w-full h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/character-cutout-v6.webp"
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

      {/* Smooth bottom atmosphere vignette melting close-up into #101014 */}
      <div
        ref={bottomVignetteRef}
        className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(16, 16, 20, 0.92) 0%, rgba(16, 16, 20, 0.34) 45%, transparent 100%)",
        }}
      />
    </div>
  );
}
