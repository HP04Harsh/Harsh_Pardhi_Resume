import { projects, skillGroups, skillMatchesTool, type SkillGroup } from "../data/portfolio";
import { SectionHeader, Panel, Tag } from "./ui";
import { Icon, type IconName } from "./Icon";
import { ToolIcon } from "./ToolIcon";

const groupIcon: Record<SkillGroup["id"], IconName> = {
  backend: "terminal",
  ai: "beaker",
  llmops: "gauge",
  cloud: "cloud",
};

const groupTone: Record<SkillGroup["id"], string> = {
  backend: "text-amber-900 bg-amber-100",
  ai: "text-emerald-800 bg-emerald-100",
  llmops: "text-indigo-800 bg-indigo-100",
  cloud: "text-sky-800 bg-sky-100",
};

const allProjectTools = projects.flatMap((project) => project.stack);

export function SkillsMatrix({
  selectedSkill,
  onSelectSkill,
}: {
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}) {
  return (
    <section id="skills" className="scroll-mt-24 pt-10 md:pt-14">
      <SectionHeader
        index="05"
        kicker="Stack"
        title={
          <>
            Four groups,
            <span className="font-serif-i font-normal text-azure-deep"> one toolbelt.</span>
          </>
        }
        description="Exact resume stack with official tool icons. Click any matching tool to filter projects."
      />

      <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10.5px] text-[#45464d]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-mint" />
          Verified in shipped GitHub repos (click to filter)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />
          Resume stack / ongoing practice
        </span>
      </div>

      <div className="grid gap-3.5 md:grid-cols-2">
        {skillGroups.map((group, i) => {
          const tone = groupTone[group.id];
          return (
            <Panel
              key={group.id}
              data-delay={String((i % 4) + 1) as "1" | "2" | "3" | "4"}
              className="lift reveal p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${tone}`}>
                    <Icon name={groupIcon[group.id]} className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-[15px] font-bold tracking-tight text-ink">
                      {group.title}
                    </h3>
                    <p className="text-[11.5px] text-[#45464d]">{group.blurb}</p>
                  </div>
                </div>
                <span className="rounded-full bg-paper-2 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#2c2d33]">
                  {group.tags.length}
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {group.tags.map((tool) => {
                  const selectable = allProjectTools.some((pt) => skillMatchesTool(tool, pt));
                  const active = selectedSkill?.toLowerCase() === tool.toLowerCase();
                  const pill = (
                    <Tag className={active ? "border-azure bg-azure-soft text-azure-deep" : selectable ? "border-mint/35" : "opacity-85"}>
                      <ToolIcon name={tool} className="h-3.5 w-3.5 shrink-0" />
                      {tool}
                      {selectable ? (
                        <span className="ml-0.5 h-1.5 w-1.5 rounded-full bg-mint" aria-hidden="true" />
                      ) : null}
                    </Tag>
                  );
                  return selectable ? (
                    <button
                      key={tool}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onSelectSkill(active ? null : tool)}
                      title={`Filter projects using ${tool}`}
                      className={`rounded-full focus-visible:outline-offset-2 ${
                        active ? "ring-2 ring-azure ring-offset-1" : ""
                      }`}
                    >
                      {pill}
                    </button>
                  ) : (
                    <span key={tool}>{pill}</span>
                  );
                })}
              </div>
            </Panel>
          );
        })}
      </div>
    </section>
  );
}
