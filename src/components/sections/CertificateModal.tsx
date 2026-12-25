"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ExternalLink, X, ZoomIn, ZoomOut } from "lucide-react";
import type { RecognitionItem } from "@/data/portfolio";
import { CINEMATIC_EASE } from "@/lib/motion";

interface CertificateModalProps {
  item: RecognitionItem | null;
  onClose: () => void;
}

/**
 * Accessible credential viewer for verified public certificate assets.
 * Only opened when a recognition item includes a verified `certificateUrl`.
 */
export function CertificateModal({ item, onClose }: CertificateModalProps) {
  const [mounted, setMounted] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setZoomed(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item || !item.certificateUrl) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    window.__lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [item, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {item && item.certificateUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title} credential viewer`}
          className="fixed inset-0 z-[70] bg-charcoal/88 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: CINEMATIC_EASE }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative w-full max-w-4xl max-h-[90svh] overflow-y-auto no-scrollbar bg-surface border border-hairline-strong rounded-2xl p-5 sm:p-8 shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-hairline">
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-card border border-hairline-strong text-accent shrink-0">
                  <Award className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-accent">
                    {item.categoryLabel} &middot; {item.issuer}
                  </p>
                  <h3 className="mt-1 text-xl sm:text-2xl font-semibold text-ink tracking-tight">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {item.certificateType !== "pdf" && (
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    aria-label={zoomed ? "Reset certificate zoom" : "Zoom in certificate"}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-hairline hover:border-hairline-strong bg-card text-ink cursor-pointer focus-visible:outline-accent"
                  >
                    {zoomed ? (
                      <ZoomOut className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                )}
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close credential viewer"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-hairline hover:border-hairline-strong bg-card text-ink cursor-pointer focus-visible:outline-accent"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-6">
              {item.certificateType === "pdf" ? (
                <iframe
                  src={item.certificateUrl}
                  title={item.title}
                  className="w-full h-[62svh] rounded-xl border border-hairline bg-charcoal"
                />
              ) : (
                <div className="rounded-xl overflow-auto border border-hairline bg-charcoal max-h-[65svh]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.certificateUrl}
                    alt={`${item.title} certificate`}
                    loading="lazy"
                    className={
                      zoomed
                        ? "w-[165%] max-w-none h-auto block"
                        : "w-full h-auto max-h-[65svh] object-contain block mx-auto"
                    }
                  />
                </div>
              )}
            </div>

            <div className="mt-5 flex justify-end">
              <a
                href={item.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-accent hover:bg-accent-hover text-charcoal text-xs font-semibold tracking-wide transition-colors"
              >
                <span>Open original</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
