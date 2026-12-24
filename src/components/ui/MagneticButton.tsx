"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { isTouchDevice, prefersReducedMotion } from "@/lib/motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  strength?: number;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className,
  href,
  download,
  target,
  rel,
  onClick,
  strength = 0.24,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice() || prefersReducedMotion() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setPos({ x: dx * strength, y: dy * strength });
  };

  const handleLeave = () => setPos({ x: 0, y: 0 });

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="inline-flex"
    >
      <motion.div
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: "spring", stiffness: 260, damping: 20, mass: 0.4 }}
      >
        {href ? (
          <a
            href={href}
            download={download}
            target={target}
            rel={rel}
            onClick={onClick}
            aria-label={ariaLabel}
            className={cn(
              "inline-flex items-center justify-center gap-2.5 whitespace-nowrap transition-colors duration-300",
              className
            )}
          >
            {children}
          </a>
        ) : (
          <button
            type="button"
            onClick={onClick}
            aria-label={ariaLabel}
            className={cn(
              "inline-flex items-center justify-center gap-2.5 whitespace-nowrap transition-colors duration-300 cursor-pointer",
              className
            )}
          >
            {children}
          </button>
        )}
      </motion.div>
    </div>
  );
}
