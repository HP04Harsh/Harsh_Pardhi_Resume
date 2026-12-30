import { quickFacts } from "../data/portfolio";
import { SectionHeader, Panel } from "./ui";

export function AboutPanel() {
  return (
    <section id="about" className="scroll-mt-24 pt-10 md:pt-14">
      <SectionHeader index="02" kicker="Profile" title="How I build." />

      <div className="grid gap-4 lg:grid-cols-[1.45fr_1fr]">
        <Panel className="reveal flex flex-col justify-center p-5 md:p-6">
          <div className="space-y-3 text-[14.5px] leading-relaxed text-[#1f2024]">
            <p className="text-[16px] font-semibold leading-snug text-ink">
              Moving enterprise AI beyond prototypes — grounded on verified runbooks, bounded by deterministic guardrails, and measured by real operational impact.
            </p>
            <p>
              At Hexaware Technologies, I shipped 2 production Microsoft Copilot Studio assistants and automated migration, storage-risk, and reporting pipelines across 5,000+ users and 10TB+ of NetApp storage. Outside delivery, I build open-source LLM guardrails, async RAG APIs, and Terraform-backed AKS observability stacks.
            </p>
          </div>
        </Panel>

        {/* compact spec sheet (avatar removed — already visible in left sticky sidebar) */}
        <Panel className="reveal overflow-hidden" data-delay="1">
          <div className="flex items-center justify-between border-b border-line bg-paper-2/50 px-4 py-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#2c2d33]">
              profile_meta.json
            </span>
            <span className="font-mono text-[10px] text-mint">verified</span>
          </div>
          <dl className="divide-y divide-line">
            {quickFacts.map((f) => (
              <div key={f.k} className="flex items-center justify-between gap-3 px-4 py-2.5">
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
                  {f.k}
                </dt>
                <dd className="text-right text-[13px] font-semibold text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>
    </section>
  );
}
