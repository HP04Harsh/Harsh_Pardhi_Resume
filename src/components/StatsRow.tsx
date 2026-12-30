import { stats } from "../data/portfolio";
import { Panel } from "./ui";

export function StatsRow() {
  return (
    <div className="reveal mt-4 grid grid-cols-2 gap-3.5 md:grid-cols-4">
      {stats.map((s, i) => (
        <Panel
          key={s.label}
          data-delay={String(i + 1) as "1" | "2" | "3" | "4"}
          className="lift reveal group relative overflow-hidden p-4"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              0{i + 1}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-line-strong transition-colors duration-200 group-hover:bg-azure" />
          </div>
          <p className="mt-2 font-display text-[1.9rem] font-bold tracking-[-0.045em] text-ink sm:text-3xl md:text-[2.35rem]">
            {s.value}
          </p>
          <p className="mt-1 text-[13px] font-semibold text-ink">{s.label}</p>
          <p className="font-mono text-[11px] leading-snug tracking-tight text-[#45464d]">{s.note}</p>
        </Panel>
      ))}
    </div>
  );
}
