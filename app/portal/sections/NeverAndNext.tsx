import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";
import { ArrowLink, PlannedBadge } from "@/app/components/ScreenSection";
import { TRUST_HREF } from "@/app/lib/site";

const NEVER = [
  "It never diagnoses.",
  "It never recommends a medication, a dose or a plan item.",
  "It never colors a result good or bad.",
  "It never writes to your EHR.",
];

// No EHR is named.
const NEXT = ["Intake from Fullscript", "Intake from EHRs"];

export function NeverDoes() {
  return (
    <section id="never" className="relative py-24 md:py-32 px-6 bg-bg-secondary/40 scroll-mt-20">
      <SectionDivider />
      <div className="max-w-[1000px] mx-auto">
        <TealRule />
        <SectionHeading>What it never does.</SectionHeading>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {NEVER.map((n, i) => (
            <Reveal key={n} delay={i * 0.06}>
              <div className="h-full rounded-3xl bg-bg-primary border border-white/5 p-7">
                <p className="font-headline font-bold text-lg text-text-primary">{n}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <ArrowLink href={TRUST_HREF}>See the clinical rules</ArrowLink>
        </div>
      </div>
    </section>
  );
}

export function ComingNext() {
  return (
    <section id="coming-next" className="relative py-24 md:py-32 px-6 scroll-mt-20">
      <SectionDivider />
      <div className="max-w-[1000px] mx-auto">
        <TealRule />
        <SectionHeading>Coming next.</SectionHeading>
        <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {NEXT.map((n, i) => (
            <li key={n}>
              <Reveal delay={i * 0.06} className="h-full flex items-center justify-between gap-4 rounded-3xl bg-bg-secondary border border-white/5 p-6">
                <span className="font-headline font-bold text-lg text-text-primary">{n}</span>
                <PlannedBadge />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
