import { certifications, education } from "../data/portfolio";
import { SectionHeader, Panel } from "./ui";
import { Icon } from "./Icon";

export function CertsEducation() {
  return (
    <>
      <section id="certs" className="scroll-mt-24 pt-10 md:pt-14">
        <SectionHeader
          index="06"
          kicker="Certifications"
          title="Cloud & AI Certifications."
          description="Verified Microsoft Azure credentials."
        />

        <div className="grid gap-3.5 md:grid-cols-2">
          {certifications.map((cert, i) => (
            <Panel
              key={cert.code}
              data-delay={String((i % 2) + 1) as "1" | "2"}
              className="reveal lift group overflow-hidden"
            >
              <a
                href={cert.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 sm:p-5"
              >
                <img
                  src={cert.badge}
                  alt={cert.badgeAlt}
                  width={68}
                  height={68}
                  loading="lazy"
                  className="h-[4.25rem] w-[4.25rem] shrink-0 object-contain drop-shadow-xs transition-transform duration-300 group-hover:scale-105"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-azure">
                      {cert.code}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-mint-soft px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-mint">
                      <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                      Earned
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-[15.5px] font-bold leading-snug text-ink group-hover:text-azure-deep">
                    {cert.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-[#45464d]">{cert.issuer}</p>
                </div>
                <Icon
                  name="arrowUpRight"
                  className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-azure"
                />
              </a>
            </Panel>
          ))}
        </div>
      </section>

      <section id="education" className="scroll-mt-24 pt-10 md:pt-14">
        <SectionHeader
          index="07"
          kicker="Education"
          title="Academic Background."
        />

        <Panel className="reveal overflow-hidden">
          <ul className="divide-y divide-line">
            {education.map((e) => (
              <li
                key={e.degree}
                className="flex flex-col gap-3 px-4 py-4 transition-colors hover:bg-paper-2/35 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div className="flex items-center gap-3.5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-white p-1 shadow-xs">
                    <img
                      src={e.logo}
                      alt={e.logoAlt}
                      width={44}
                      height={44}
                      loading="lazy"
                      className="h-10 w-10 object-contain"
                    />
                  </span>
                  <div>
                    <h3 className="font-display text-[15.5px] font-bold tracking-tight text-ink">
                      {e.degree}
                    </h3>
                    <p className="text-[13px] font-medium text-[#2c2d33]">{e.school}</p>
                    {e.meta && (
                      <p className="mt-0.5 font-mono text-[11px] font-semibold text-azure-deep">
                        {e.meta}
                      </p>
                    )}
                  </div>
                </div>
                <span className="shrink-0 self-start rounded-full border border-line-strong bg-white px-3 py-1 font-mono text-[11px] font-medium tracking-tight text-ink sm:self-auto">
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
