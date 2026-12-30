import { useState } from "react";
import { projects, skillMatchesTool, type ProjectItem } from "../data/portfolio";
import { SectionHeader, Panel, Tag } from "./ui";
import { Icon } from "./Icon";
import { ToolIcon } from "./ToolIcon";

type Category = "All" | ProjectItem["category"];

const categories: Category[] = ["All", "Guardrails", "Agents", "AI & RAG"];

function ProjectDetails({ points }: { points: string[] }) {
  const [open, setOpen] = useState(false);

  return (
    <details
      className="group/details mt-3 border-t border-line pt-2.5"
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 py-0.5 text-[12.5px] font-semibold text-ink marker:hidden hover:text-azure-deep [&::-webkit-details-marker]:hidden">
        Architecture highlights
        <Icon
          name="arrow"
          className="h-3.5 w-3.5 rotate-90 text-muted transition-transform group-open/details:-rotate-90"
        />
      </summary>
      {open && (
        <ul className="mt-2 space-y-1.5">
          {points.map((point, index) => (
            <li key={index} className="flex gap-2 text-[12.5px] leading-snug text-[#1f2024]">
              <Icon
                name="check"
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint"
                strokeWidth={2.2}
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}
    </details>
  );
}

export function ProjectsPanel({
  selectedSkill,
  onClearSkill,
}: {
  selectedSkill: string | null;
  onClearSkill: () => void;
}) {
  const [category, setCategory] = useState<Category>("All");
  const filteredProjects = projects.filter((project) => {
    if (selectedSkill) {
      return project.stack.some((tool) => skillMatchesTool(selectedSkill, tool));
    }
    return category === "All" || project.category === category;
  });

  return (
    <section id="projects" className="scroll-mt-24 pt-10 md:pt-14">
      <SectionHeader
        index="04"
        kicker="Projects"
        title={
          <>
            Selected
            <span className="font-serif-i font-normal text-azure-deep"> builds.</span>
          </>
        }
        description="1 shipped open-source system + 3 flagship architectures currently in progress (aligned with my resume)."
      />

      <div className="mb-4 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter featured projects">
        <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          Focus
        </span>
        {categories.map((item) => {
          const selected = !selectedSkill && category === item;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setCategory(item);
                if (selectedSkill) onClearSkill();
              }}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                selected
                  ? "border-ink bg-ink text-paper shadow-xs"
                  : "border-line-strong bg-white text-[#2c2d33] hover:border-azure hover:text-azure-deep"
              }`}
            >
              {item}
            </button>
          );
        })}
        {selectedSkill && (
          <span className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-azure-soft px-3 py-1.5 text-xs font-medium text-azure-deep">
            <ToolIcon name={selectedSkill} className="h-3.5 w-3.5 shrink-0" />
            {selectedSkill}
            <button
              type="button"
              onClick={onClearSkill}
              aria-label={`Clear ${selectedSkill} project filter`}
              className="grid h-4 w-4 place-items-center rounded-full font-semibold hover:bg-white/70"
            >
              ×
            </button>
          </span>
        )}
      </div>

      {filteredProjects.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {filteredProjects.map((p, i) => (
            <Panel
              key={p.id}
              data-delay={String((i % 2) + 1) as "1" | "2"}
              className="reveal lift group flex flex-col overflow-hidden"
            >
              {/* compact header strip with honest Shipped / In Progress badge */}
              <div className="flex items-center justify-between border-b border-line bg-paper-2/55 px-4 py-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-azure-soft text-azure-deep">
                    <Icon name={p.icon} className="h-4 w-4" />
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
                      p.state === "shipped"
                        ? "bg-mint-soft text-mint"
                        : "border border-amber/30 bg-amber-soft text-amber"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        p.state === "shipped" ? "bg-mint" : "bg-amber"
                      }`}
                    />
                    {p.status}
                  </span>
                </div>
                <span className="font-display text-sm font-bold tracking-tight text-muted">
                  {p.id}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <h3 className="font-display text-[17px] font-bold leading-snug tracking-tight text-ink">
                  {p.name}
                </h3>
                <p className="mt-1 font-mono text-[10.5px] font-semibold tracking-tight text-azure-deep">
                  {p.proof}
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#1f2024]">{p.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.stack.map((tool) => (
                    <Tag key={tool}>
                      <ToolIcon name={tool} className="h-3.5 w-3.5 shrink-0" />
                      {tool}
                    </Tag>
                  ))}
                </div>

                <ProjectDetails points={p.points} />

                <div className="mt-auto flex flex-wrap items-center gap-3 pt-3">
                  {p.demoHref ? (
                    <a
                      href={p.demoHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-ink px-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-azure-deep"
                    >
                      Live demo
                      <Icon name="arrowUpRight" className="h-3 w-3" />
                    </a>
                  ) : null}
                  <a
                    href={p.repoHref}
                    target="_blank"
                    rel="noreferrer"
                    className="group/link inline-flex h-8 items-center gap-1.5 rounded-lg border border-line-strong bg-white px-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-azure hover:text-azure-deep"
                  >
                    <Icon name="github" className="h-3.5 w-3.5" />
                    {p.repoLabel}
                    <Icon name="arrowUpRight" className="h-3 w-3 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </Panel>
          ))}
        </div>
      ) : (
        <Panel className="p-5 text-sm text-[#1f2024]" role="status">
          No featured projects currently list {selectedSkill}. Choose another tool to explore related work.
        </Panel>
      )}
    </section>
  );
}
