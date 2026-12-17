import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";

// The problem.
export default function BlindSpot() {
  return (
    <section className="relative py-24 md:py-36 px-6">
      <SectionDivider />
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-20">
        <div>
          <TealRule />
          <SectionHeading>The month between visits is invisible.</SectionHeading>
        </div>
        <Reveal delay={0.1}>
          <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
            Patients leave with a plan of supplements, peptides, habits and
            medications. Until they come back, you can&apos;t see what was
            taken, what was skipped, or why. Visits open with reconstruction
            from memory, and the EHR was never built to hold this record.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
