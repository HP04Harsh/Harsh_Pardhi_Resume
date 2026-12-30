import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-azure" />
      {children}
    </span>
  );
}

export function SectionHeader({
  index,
  kicker,
  title,
  description,
}: {
  index?: string;
  kicker: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <div className="reveal mb-5 flex flex-col gap-2.5 border-b border-line pb-4 md:mb-6 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="mb-1.5 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          {index ? <span className="text-azure">{index}</span> : null}
          {index ? <span className="h-px w-6 bg-line-strong" /> : null}
          <span>{kicker}</span>
        </div>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink md:text-[2rem] md:leading-[1.1]">
          {title}
        </h2>
      </div>
      {description && (
        <p className="max-w-sm text-[13px] leading-relaxed text-[#2c2d33] md:text-right">{description}</p>
      )}
    </div>
  );
}

export function Tag({ children, muted = false, className }: { children: ReactNode; muted?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium tracking-tight transition-colors duration-200",
        muted
          ? "border-line bg-paper/50 text-muted"
          : "border-line-strong/80 bg-white text-ink hover:border-azure hover:bg-azure-soft hover:text-azure-deep",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Panel({
  children,
  className,
  as: As = "div",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "aside";
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <As
      className={cn(
        "rounded-xl border border-line bg-surface/80 backdrop-blur-[1px] shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_18px_40px_-30px_rgba(11,11,12,0.25)]",
        className,
      )}
      {...rest}
    >
      {children}
    </As>
  );
}

/** Tiny window-chrome header for terminal / dashboard cards. */
export function CardChrome({ label, right }: { label: string; right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#e2654a]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#e2b13c]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#5aa469]" />
        <span className="ml-3 font-mono text-[11px] tracking-tight text-muted">{label}</span>
      </div>
      {right}
    </div>
  );
}
