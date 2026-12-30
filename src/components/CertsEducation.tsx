import { certifications, education } from "../data/portfolio";
import { SectionHeader, Panel } from "./ui";
import { Icon } from "./Icon";

export function CertsEducation() {
  return (
    <>
      <section id="certs" className="scroll-mt-24 pt-20 md:pt-28">
        <SectionHeader
          index="06"
          kicker="Certifications"
          title="Cloud & AI Certifications."
          description="Verified Microsoft Azure credentials."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {certifications.map((cert, i) => (
            <Panel
              key={cert.code}
              data-delay={String((i % 2) + 1) as "1" | "2"}
              className="reveal lift group flex flex-col overflow-hidden p-5 sm:p-6"
            >
              <a
                href={cert.href}
                target="_blank"
                rel="noreferrer"
                className="flex h-full flex-col"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-sky-200 to-emerald-100 font-display text-lg font-bold text-azure-deep shadow-sm transition-transform duration-300 group-hover:scale-105">
                    {cert.code.split(/[- ]/)[0]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-mint">
                    <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                    Earned
                  </span>
                </div>
                <div className="mt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{cert.code}</p>
                  <h3 className="mt-1 font-display text-base font-semibold leading-snug text-ink group-hover:text-azure-deep">
                    {cert.title}
                  </h3>
                </div>
                <div className="mt-auto flex items-center justify-between pt-4 font-mono text-[11px] text-muted">
                  <span>{cert.issuer}</span>
                  <Icon name="arrowUpRight" className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </a>
            </Panel>
          ))}
        </div>
      </section>

      <section id="education" className="scroll-mt-24 pt-20 md:pt-28">
        <SectionHeader
          index="07"
          kicker="Education"
          title="Academic Background."
        />

        <Panel className="reveal overflow-hidden">
          <ul className="divide-y divide-line">
            {education.map((e) => (
              <li key={e.degree} className="flex flex-col gap-3 p-5 transition-colors hover:bg-paper-2/40 sm:p-6 md:flex-row md:items-center md:justify-between md:p-7">
                <div className="flex items-start gap-4">
                  <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-paper font-display text-sm font-bold text-azure-deep">
                    {e.degree.includes("Master") ? "M" : "B"}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold tracking-tight text-ink md:text-lg">
                      {e.degree}
                    </h3>
                    <p className="text-sm text-ink-soft">{e.school}</p>
                    {e.meta && (
                      <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-tight text-azure-deep">
                        <Icon name="gauge" className="h-3.5 w-3.5" />
                        {e.meta}
                      </p>
                    )}
                  </div>
                </div>
                <span className="shrink-0 self-start rounded-full border border-line bg-paper px-3 py-1 font-mono text-[11px] tracking-tight text-ink-soft md:self-auto">
                  {e.year}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </section>
    </>
  );
}
