import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";
import { ArrowLink } from "@/app/components/ScreenSection";
import { EVIDENCE_HREF } from "@/app/lib/site";
import { FROM_EXEC_SUMMARY, LIVE_RESEARCH } from "@/app/lib/stats";

// The headline figure is studies indexed, matching /research.
const NUMBERS = [
  { value: LIVE_RESEARCH.studies, label: "studies indexed" },
  { value: LIVE_RESEARCH.highQualityStudies, label: "RCTs, meta-analyses and systematic reviews" },
  { value: LIVE_RESEARCH.supplementsCovered, label: "supplements covered" },
  { value: LIVE_RESEARCH.habitFindings, label: `habit findings across ${LIVE_RESEARCH.habits} habits` },
  { value: `Over ${FROM_EXEC_SUMMARY.evidenceClaims}`, label: "evidence claims" },
];

export default function EvidenceStrip() {
  const [headline, ...rest] = NUMBERS;
  return (
    <section className="relative py-24 md:py-32 px-6">
      <SectionDivider />
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-[820px]">
          <TealRule />
          <SectionHeading>Evidence behind every screen.</SectionHeading>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg text-text-secondary leading-relaxed">
              Every finding traced to a cited source. The clinician draws the
              conclusions.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-[1.2fr_2fr] gap-4">
            <div className="rounded-3xl bg-bg-secondary border border-accent/20 p-8 sm:p-10 flex flex-col justify-end">
              <p className="font-headline font-extrabold text-5xl sm:text-6xl text-text-primary tabular-nums tracking-tight">
                {headline.value}
              </p>
              <p className="mt-3 text-text-secondary">{headline.label}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {rest.map((n) => (
                <div key={n.label} className="rounded-3xl bg-bg-secondary border border-white/5 p-6 sm:p-7">
                  <p className="font-headline font-bold text-3xl text-text-primary tabular-nums">{n.value}</p>
                  <p className="mt-2 text-[14.5px] text-text-secondary">{n.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-10">
          <ArrowLink href={EVIDENCE_HREF}>See the evidence</ArrowLink>
        </div>
      </div>
    </section>
  );
}
