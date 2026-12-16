import { Reveal, SectionDivider, SectionHeading } from "@/app/components/ui";
import { ArrowLink } from "@/app/components/ScreenSection";
import { TRUST_HREF } from "@/app/lib/site";

export default function ClinicianInCharge() {
  return (
    <section className="relative py-24 md:py-32 px-6 bg-bg-secondary/40">
      <SectionDivider />
      <div className="max-w-[900px] mx-auto text-center">
        <SectionHeading>The clinician stays in charge.</SectionHeading>
        <Reveal delay={0.1}>
          <p className="mt-8 text-lg text-text-secondary leading-relaxed">
            SuppVis organizes the picture. The clinician draws the conclusions.
            The review order follows fixed clinical rules, never AI. The EHR
            stays the record.
          </p>
          <div className="mt-8">
            <ArrowLink href={TRUST_HREF}>Read the clinical rules</ArrowLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
