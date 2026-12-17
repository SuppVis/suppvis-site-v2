import { Reveal, SectionDivider, SectionHeading, TealRule } from "@/app/components/ui";
import { BOOK_DEMO_HREF, PATIENT_WAITLIST_ID } from "@/app/lib/site";

const linkClass = "text-accent font-semibold hover:text-accent-hover transition-colors";

export default function HowYouGetIt() {
  return (
    <section id="how-you-get-it" className="relative py-24 md:py-32 px-6 bg-bg-secondary/40 scroll-mt-20">
      <SectionDivider />
      <div className="max-w-[760px] mx-auto">
        <TealRule />
        <SectionHeading>How you get it.</SectionHeading>
        <Reveal delay={0.1}>
          <div className="mt-6 space-y-4 text-lg text-text-secondary leading-relaxed">
            <p>
              SuppVis comes through your practice. If your clinician uses it,
              they&apos;ll send you an invite.
            </p>
            <p>
              For practices:{" "}
              <a href={BOOK_DEMO_HREF} className={linkClass}>
                Book a demo
              </a>
              .
            </p>
            <p>
              Not with a practice yet?{" "}
              <a href={`#${PATIENT_WAITLIST_ID}`} className={linkClass}>
                Join the waitlist
              </a>
              .
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
