import { profile } from "../data/portfolio";
import { SectionHeader, Panel } from "./ui";
import { Icon } from "./Icon";

export function BuildingPanel() {
  return (
    <section id="building" className="scroll-mt-24 pt-10 md:pt-14">
      <SectionHeader
        index="08"
        kicker="Documents"
        title="Cover Letter."
        description="Resume download lives in the top Overview card."
      />

      <Panel className="reveal lift flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-azure-soft text-azure-deep">
            <Icon name="download" className="h-4.5 w-4.5" />
          </span>
          <div>
            <h3 className="font-display text-[15.5px] font-bold tracking-tight text-ink">
              Generic Applied AI Cover Letter
            </h3>
            <p className="font-mono text-[11px] text-[#45464d]">{profile.coverLetterDownloadName}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={profile.coverLetterFile}
            download={profile.coverLetterDownloadName}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-line-strong bg-white px-4 text-xs font-semibold text-ink transition hover:border-ink hover:bg-ink hover:text-white"
          >
            <Icon name="download" className="h-3.5 w-3.5" />
            Download cover letter
          </a>
          <a
            href="#home"
            className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-azure transition hover:text-azure-deep"
          >
            Resume ↑
          </a>
        </div>
      </Panel>
    </section>
  );
}
