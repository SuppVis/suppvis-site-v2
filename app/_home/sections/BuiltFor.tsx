import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";

// Gate: confirm primary care is a target before publish.
const CARDS = [
  {
    title: "Integrative and naturopathic",
    body: "Every supplement and protocol, including what patients add on their own.",
  },
  {
    title: "Functional and longevity",
    body: "Labs, wearables and the plan, lined up on one timeline.",
  },
  {
    title: "Peptide and hormone",
    body: "Logged timing and adherence for every protocol, with interaction flags.",
  },
  {
    title: "Primary care",
    body: "The supplements and habits your patients rarely mention, organized before the visit.",
  },
];

export default function BuiltFor() {
  return (
    <section className="relative py-24 md:py-36 px-6 bg-bg-secondary/40">
      <SectionDivider />
      <div className="max-w-[1200px] mx-auto">
        <TealRule />
        <SectionHeading>Built for your practice.</SectionHeading>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="h-full rounded-3xl bg-bg-primary border border-white/5 p-7">
                <h3 className="font-headline font-bold text-lg text-text-primary">{c.title}</h3>
                <p className="mt-3 text-[15px] text-text-secondary leading-relaxed">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
