import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";
import { PlannedBadge } from "@/app/components/ScreenSection";

const NEVER = [
  "No good or bad colors.",
  "No effect or adherence percent on prescriptions.",
  "Nothing written back to the EHR.",
  "No conclusions. Those belong to the clinician.",
];

const NEXT = [
  "Clinical assistant",
  "Intake from Fullscript",
  "Intake from appointment files",
  "EHR launch",
];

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
        <Reveal delay={0.1}>
          <p className="mt-6 text-lg text-text-secondary leading-relaxed">
            Planned, not available today.
          </p>
        </Reveal>
        <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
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
