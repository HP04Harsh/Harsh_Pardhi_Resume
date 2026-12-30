import { experience } from "../data/portfolio";
import { SectionHeader, Panel } from "./ui";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="scroll-mt-24 pt-10 md:pt-14">
      <SectionHeader
        index="03"
        kicker="Experience"
        title={
          <>
            Where I&apos;ve
            <span className="font-serif-i font-normal text-azure-deep"> shipped.</span>
          </>
        }
        description="Production impact across applied AI, cloud migration, storage analytics, and workflow automation."
      />

      <div className="space-y-4">
        {experience.map((job) => (
          <Panel key={job.role} className="reveal overflow-hidden">
            {/* job header */}
            <div className="flex flex-col gap-3 border-b border-line bg-paper-2/40 px-5 py-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3.5">
                <img
                  src="/harsh-prev-128.webp"
                  alt="Harsh Pardhi"
                  width={44}
                  height={44}
                  loading="lazy"
                  className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-line shadow-xs"
                />
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                    {job.role}
                  </h3>
                  <p className="text-[13px] font-medium text-[#2c2d33]">
                    {job.company} · <span className="text-[#45464d]">{job.location}</span>
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-soft px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-tight text-mint">
                  <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-mint" />
                  {job.status}
                </span>
                <span className="rounded-full border border-line-strong bg-white px-2.5 py-1 font-mono text-[10.5px] font-medium tracking-tight text-ink">
                  {job.period}
                </span>
              </div>
            </div>

            {/* crisp high-contrast outcomes */}
            <ol className="divide-y divide-line">
              {job.points.map((p, i) => (
                <li
                  key={p.title}
                  className="reveal flex flex-col gap-2 px-5 py-3.5 sm:flex-row sm:items-start sm:gap-4"
                  data-delay={String((i % 4) + 1) as "1" | "2" | "3" | "4"}
                >
                  <div className="flex shrink-0 items-center gap-2.5 sm:w-52 sm:flex-col sm:items-start sm:gap-1">
                    <span className="font-display text-[13.5px] font-bold text-ink">
                      {p.title}
                    </span>
                    <span className="rounded-full bg-azure-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-azure-deep">
                      {p.metric}
                    </span>
                  </div>
                  <p className="flex-1 text-[13.5px] leading-relaxed text-[#141518] md:text-[14px]">
                    {p.detail}
                  </p>
                </li>
              ))}
            </ol>
          </Panel>
        ))}
      </div>
    </section>
  );
}
