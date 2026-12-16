import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";
import { PlannedBadge } from "@/app/components/ScreenSection";
import { FROM_EXEC_SUMMARY as X, LIVE_RESEARCH as L } from "@/app/lib/stats";

// One card per layer. Never state how many layers there are in copy.
const LAYERS: { name: string; hold: string; clinic: string; planned?: string }[] = [
  {
    name: "Supplements",
    hold: `${L.studies} studies indexed, including ${L.highQualityStudies} RCTs, meta-analyses and systematic reviews. ${L.supplementsCovered} supplements covered, and over ${X.evidenceClaims} evidence claims.`,
    clinic: "Evidence context and interaction flags for every item on a plan, including the ones a patient adds.",
  },
  {
    name: "Peptides",
    hold: `${X.peptides} peptides and about ${X.peptideArticles} articles.`,
    clinic: "Peptides on a protocol carry the same evidence context as supplements, with regulatory status quoted from source.",
  },
  {
    name: "Habits",
    hold: `${L.habitFindings} habit findings across ${L.habits} habits, and ${X.trackableBehaviors} trackable behaviors.`,
    clinic: "Habits on a plan are logged like any other item, with the research behind them.",
  },
  {
    name: "Conditions",
    hold: `${X.conditions} conditions mapped to ${X.icd10Codes} ICD-10-CM codes.`,
    clinic: "The patient's conditions give context to every flag and association.",
  },
  {
    name: "Medications",
    hold: "Every current US medicine by brand, generic, strength and form.",
    clinic: "Logged for interaction flags and analysis context only. SuppVis never advises on medications.",
  },
  {
    name: "Bloodwork",
    hold: `${X.labMarkers} lab markers.`,
    clinic: "Results appear as the lab printed them.",
  },
  {
    name: "Wearables",
    hold: `${X.appleHealthSignals} reviewed Apple Health signals.`,
    clinic: "Shown against the patient's own usual range, labeled by source.",
    planned: "Oura, WHOOP, Garmin and Fitbit",
  },
];

export default function KnowledgeLayers() {
  return (
    <section id="layers" className="relative py-24 md:py-32 px-6 scroll-mt-20">
      <SectionDivider />
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-[820px]">
          <TealRule />
          <SectionHeading>The knowledge layers.</SectionHeading>
        </div>
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {LAYERS.map((l, i) => (
            <Reveal key={l.name} delay={(i % 3) * 0.08}>
              <div className="h-full rounded-3xl bg-bg-secondary border border-white/5 p-7 sm:p-8">
                <h3 className="font-headline font-bold text-2xl text-text-primary">{l.name}</h3>
                <p className="mt-6 text-[10px] uppercase tracking-[0.15em] text-text-muted">What we hold</p>
                <p className="mt-2 text-[15px] text-text-primary/90 leading-relaxed">{l.hold}</p>
                <p className="mt-6 text-[10px] uppercase tracking-[0.15em] text-accent">What it means in the clinic</p>
                <p className="mt-2 text-[15px] text-text-secondary leading-relaxed">{l.clinic}</p>
                {l.planned && (
                  <p className="mt-6 flex flex-wrap items-center gap-2 text-[14px] text-text-secondary">
                    <PlannedBadge />
                    {l.planned}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
