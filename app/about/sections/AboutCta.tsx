import { Reveal, SectionDivider, SectionHeading, primaryButton } from "@/app/components/ui";
import { ArrowLink } from "@/app/components/ScreenSection";
import { BOOK_DEMO_HREF, EVIDENCE_HREF } from "@/app/lib/site";

export default function AboutCta() {
  return (
    <section className="relative py-24 md:py-32 px-6 bg-bg-secondary/40">
      <SectionDivider />
      <div className="max-w-[760px] mx-auto text-center">
        <SectionHeading>See it with a sample patient.</SectionHeading>
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href={BOOK_DEMO_HREF} className={primaryButton}>
              Book a demo
            </a>
            <ArrowLink href={EVIDENCE_HREF}>See the evidence</ArrowLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
