import { Reveal } from "@/app/components/ui";
import { ArrowLink } from "@/app/components/ScreenSection";
import { EVIDENCE_HREF } from "@/app/lib/site";
import { FROM_EXEC_SUMMARY, LIVE_RESEARCH } from "@/app/lib/stats";

// Evidence band. Depth lives on /evidence; this states it in one line.
const NUMBERS = [
  { value: LIVE_RESEARCH.studies, label: "studies indexed" },
  { value: `${FROM_EXEC_SUMMARY.evidenceClaims}+`, label: "evidence claims" },
  { value: FROM_EXEC_SUMMARY.peptides, label: "peptides" },
  { value: FROM_EXEC_SUMMARY.conditions, label: "conditions" },
];

export default function EvidenceStrip() {
  return (
    <section aria-label="Evidence" className="relative px-6 pb-24 md:pb-32">
      <Reveal className="max-w-[1100px] mx-auto rounded-3xl border border-white/[0.06] bg-bg-secondary/60 px-6 py-10 sm:px-10 md:py-12">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6">
          {NUMBERS.map((n) => (
            <div key={n.label} className="text-center lg:text-left">
              <dt className="sr-only">{n.label}</dt>
              <dd className="font-headline font-extrabold text-3xl sm:text-4xl text-text-primary tabular-nums tracking-tight">
                {n.value}
              </dd>
              <dd className="mt-1.5 text-sm text-text-secondary">{n.label}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-text-secondary">Every finding traced to a cited source.</p>
          <ArrowLink href={EVIDENCE_HREF}>See the evidence</ArrowLink>
        </div>
      </Reveal>
    </section>
  );
}
