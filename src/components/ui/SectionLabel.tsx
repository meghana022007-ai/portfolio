import { cn } from "@/lib/cn";

interface SectionLabelProps {
  index: string;
  label: string;
  className?: string;
}

export function SectionLabel({ index, label, className }: SectionLabelProps) {
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <span className="font-sans text-[11px] font-medium tracking-[0.22em] text-accent tabular-nums">
        {index}
      </span>
      <span aria-hidden="true" className="h-px w-7 bg-hairline-strong" />
      <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
        {label}
      </span>
    </div>
  );
}
