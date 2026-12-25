import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-charcoal text-ink flex flex-col items-center justify-center px-6 py-20 text-center">
      <span className="inline-flex items-baseline font-editorial-display text-lg tracking-[0.06em] text-ink mb-10">
        MN<span className="text-accent">.</span>
      </span>

      <p className="text-[11px] uppercase tracking-[0.26em] text-accent font-medium">
        404 &middot; Page Not Found
      </p>

      <h1 className="mt-4 font-editorial-display uppercase text-[clamp(3.2rem,9vw,6.4rem)] leading-[0.9] text-ink">
        OFF THE{" "}
        <span className="font-expressive normal-case text-accent tracking-normal">
          grid.
        </span>
      </h1>

      <p className="mt-5 text-sm sm:text-base text-muted max-w-md leading-relaxed">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
        Head back to the portfolio to explore Meghana&apos;s work.
      </p>

      <Link
        href="/"
        className="mt-9 inline-flex items-center gap-2 h-11 px-6 rounded-full bg-accent hover:bg-accent-hover text-charcoal text-sm font-semibold tracking-wide transition-colors focus-visible:outline-accent"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Return Home</span>
      </Link>
    </main>
  );
}
