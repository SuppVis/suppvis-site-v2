import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";

export default function WhyWeBuiltIt() {
  return (
    <section className="relative py-24 md:py-32 px-6">
      <SectionDivider />
      <div className="max-w-[860px] mx-auto">
        <TealRule />
        <SectionHeading>Why we built it.</SectionHeading>
        <Reveal delay={0.1}>
          <p className="mt-8 text-lg md:text-xl text-text-secondary leading-relaxed">
            We kept hearing the same thing from clinicians: the plan leaves the
            room with the patient, and nothing comes back until the next visit.
            Patients forget what they took, skip without saying why, and add
            supplements no one knows about. SuppVis started as a way to make
            sense of supplements. It became a way to give the clinician the
            whole month, built on evidence, not the open internet.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
