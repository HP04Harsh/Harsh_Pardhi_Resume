import { profile } from "../data/portfolio";
import { Eyebrow, Panel, CardChrome, Tag } from "./ui";
import { Icon } from "./Icon";
import { ToolIcon } from "./ToolIcon";

export function HeroPanel() {
  return (
    <section id="home" className="scroll-mt-24 pt-5 md:pt-7">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        {/* editorial intro */}
        <Panel className="section-glow reveal relative overflow-hidden p-6 md:p-8">
          <div className="bg-dotgrid pointer-events-none absolute -right-10 -top-10 h-36 w-36 opacity-35" />
          <Eyebrow className="text-azure">
            <span>HARSH PARDHI · SOFTWARE ENGINEER</span>
          </Eyebrow>

          <h1 className="mt-3 font-display text-[2.5rem] font-bold leading-[1.01] tracking-[-0.05em] text-ink sm:text-[3.1rem] xl:text-[3.85rem]">
            Applied AI <span className="text-azure">Engineer</span>
          </h1>

          <p className="mt-3 max-w-xl text-balance text-[15px] leading-relaxed text-[#1f2024] md:text-[16px]">
            {profile.tagline}
          </p>

          {/* grounded AI assistant chat-bubble preview fills dead space with purpose */}
          <div className="mt-5 rounded-xl border border-line-strong/70 bg-paper/75 p-3.5">
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-azure text-white shadow-xs">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  <path d="M9 10h6M9 13h4" />
                </svg>
              </span>
              <div className="min-w-0 flex-1 space-y-1.5">
                <p className="font-mono text-[11px] font-medium text-ink">
                  “Can I safely send this support ticket to an external LLM?”
                </p>
                <div className="rounded-lg border border-line bg-white px-3 py-2 text-[12.5px] leading-snug text-[#1f2024]">
                  <span className="font-semibold text-mint">GuardWrap check:</span>{" "}
                  Redacted 1 API key &amp; 1 phone number before the API call, served a cached answer via Redis ($0.00 cost), and logged the masked audit entry.
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Core technologies">
            {["Microsoft Azure", "Python", "FastAPI", "LangGraph", "Qdrant", "Docker"].map((tag) => (
              <Tag key={tag}>
                <ToolIcon name={tag} className="h-3.5 w-3.5 shrink-0" />
                {tag === "Microsoft Azure" ? "Azure (AZ-104)" : tag}
              </Tag>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4">
            {/* Single primary Resume download button across the entire site */}
            <a
              href={profile.resumeFile}
              download={profile.resumeDownloadName}
              className="lift group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:bg-azure-deep"
            >
              Download Resume
              <Icon
                name="download"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>
            <a
              href={profile.githubHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2c2d33] transition-colors hover:text-azure"
            >
              <Icon name="github" className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={profile.linkedinHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2c2d33] transition-colors hover:text-azure"
            >
              <Icon name="linkedin" className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#2c2d33] transition-colors hover:text-azure"
            >
              <Icon name="mail" className="h-4 w-4" />
              Email
            </a>
          </div>
        </Panel>

        {/* compact terminal + mini cards */}
        <div className="reveal flex flex-col gap-4" data-delay="1">
          <Panel className="flex flex-1 flex-col overflow-hidden">
            <CardChrome
              label="profile — status"
              right={
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-mint">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-mint" />
                  open
                </span>
              }
            />
            <pre className="flex-1 overflow-x-auto px-5 py-4 font-mono text-[12px] leading-relaxed text-[#1f2024]">
              <span className="text-muted">$</span> <span className="font-semibold text-azure-deep">role</span>
              {"\n"}
              Applied AI Engineer · Cloud Backend
              {"\n\n"}
              <span className="text-muted">$</span> <span className="font-semibold text-azure-deep">stack</span>
              {"\n"}
              Python · FastAPI · LangGraph · Qdrant · Azure
              {"\n\n"}
              <span className="text-muted">$</span> <span className="font-semibold text-azure-deep">availability</span>
              {"\n"}
              <span className="text-mint">●</span> Remote (US/EU Overlap) · India Hybrid
              <span className="caret ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-ink" />
            </pre>
          </Panel>

          <div className="grid grid-cols-2 gap-4">
            <Panel className="lift flex items-center gap-3.5 p-4">
              <img
                src="/badges/az-104.svg"
                alt="AZ-104 badge"
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 object-contain"
              />
              <div>
                <p className="font-display text-lg font-bold leading-none text-ink">02 Certs</p>
                <p className="mt-1 font-mono text-[11px] text-[#2c2d33]">AZ-104 · AZ-900</p>
              </div>
            </Panel>
            <Panel className="lift p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Experience
              </p>
              <p className="mt-1 font-display text-2xl font-bold leading-none text-ink">2+ yrs</p>
              <p className="mt-1 text-[11px] font-medium text-[#2c2d33]">Hexaware Tech</p>
            </Panel>
          </div>
        </div>
      </div>
    </section>
  );
}
