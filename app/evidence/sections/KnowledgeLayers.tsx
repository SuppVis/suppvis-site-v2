import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";
import { FROM_EXEC_SUMMARY as X, LIVE_RESEARCH as L } from "@/app/lib/stats";

// Plan section 2. One card per area. Never state how many there are in copy.
// FROM_EXEC_SUMMARY figures must be confirmed true on the publish date.
const LAYERS: { name: string; hold: string; clinic: string }[] = [
  {
    name: "Supplements",
    hold: `${L.supplementsCovered} supplements covered.`,
    clinic: "Evidence strength per goal, dosing as studied, safety notes.",
  },
  {
    name: "Peptides",
    hold: `${X.peptides} peptides; about ${X.peptideArticles} published articles.`,
    clinic: "Human and animal evidence kept apart, study-reported dosing only, FDA and WADA status quoted from source.",
  },
  {
    name: "Habits",
    hold: `${L.habitFindings} graded findings across ${L.habits} habits; ${X.trackableBehaviors} trackable behaviors.`,
    clinic: "Graded evidence behind every behavior in a plan.",
  },
  {
    name: "Conditions",
    hold: `${X.conditions} conditions mapped to ${X.icd10Codes} ICD-10-CM codes.`,
    clinic: "Link a coded diagnosis and see what the research shows for it.",
  },
  {
    name: "Medications",
    hold: "Every current US medicine by brand, generic, strength and form.",
    clinic: "Interaction flags that respect form and route, checked against the actual stack.",
  },
  {
    name: "Bloodwork",
    hold: `${X.labMarkers} lab markers.`,
    clinic: "Results as printed, with medication context from FDA labels.",
  },
  {
    name: "Wearables",
    hold: `${X.appleHealthSignals} Apple Health signals.`,
    clinic: "Device data labeled by source, never blended across vendors.",
  },
];

export default function KnowledgeLayers() {
  return (
    <section id="holds" className="relative py-24 md:py-32 px-6 scroll-mt-20">
      <SectionDivider />
      <div className="max-w-[1200px] mx-auto">
        <div className="max-w-[820px]">
          <TealRule />
          <SectionHeading>What SuppVis holds.</SectionHeading>
        </div>
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {LAYERS.map((l, i) => (
            <Reveal key={l.name} delay={(i % 3) * 0.08}>
              <div className="h-full rounded-3xl bg-bg-secondary border border-white/5 p-7 sm:p-8">
                <h3 className="font-headline font-bold text-2xl text-text-primary">{l.name}</h3>
                <p className="mt-4 text-[15.5px] text-text-primary/90 leading-relaxed">{l.hold}</p>
                <p className="mt-6 text-[10px] uppercase tracking-[0.15em] text-accent">In your clinic</p>
                <p className="mt-2 text-[15px] text-text-secondary leading-relaxed">{l.clinic}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
