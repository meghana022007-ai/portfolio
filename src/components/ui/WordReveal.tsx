"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

interface WordRevealProps {
  text: string;
  className?: string;
  highlightWords?: string[];
  as?: "p" | "h2" | "h3" | "div";
}

export function WordReveal({
  text,
  className,
  highlightWords = [],
  as: Tag = "p",
}: WordRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const words = el.querySelectorAll<HTMLElement>("[data-word]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.045,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            end: "bottom 58%",
            scrub: 0.45,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const tokens = text.split(" ");
  const normalized = new Set(
    highlightWords.map((w) => w.toLowerCase().replace(/[^a-z0-9-]/g, ""))
  );

  return (
    <div ref={containerRef}>
      <Tag className={cn("leading-relaxed", className)}>
        {tokens.map((word, idx) => {
          const clean = word.toLowerCase().replace(/[^a-z0-9-]/g, "");
          const isHighlight = normalized.has(clean);
          return (
            <span
              key={`${word}-${idx}`}
              data-word
              className={cn(
                "inline-block mr-[0.28em] will-change-[opacity]",
                isHighlight && "font-expressive text-ivory"
              )}
            >
              {word}
            </span>
          );
        })}
      </Tag>
    </div>
  );
}
