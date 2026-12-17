"use client";

import { useScrollReveal } from "@/app/hooks/useScrollReveal";
import { BOOK_DEMO_HREF, PATIENTS_HREF } from "@/app/lib/site";
import { PRODUCT } from "@/app/lib/stats";
import { primaryButton } from "@/app/components/ui";
import MediaSlot from "@/app/components/MediaSlot";

export default function ClinicsHero() {
  const headRef = useScrollReveal<HTMLHeadingElement>(0.05);
  const subRef = useScrollReveal<HTMLParagraphElement>(0.15);
  const ctaRef = useScrollReveal(0.25);
  const vizRef = useScrollReveal(0.35);

  return (
    <section className="relative pt-32 pb-24 md:pt-44 md:pb-36 px-6 overflow-hidden">
      <div
        className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] rounded-full opacity-[0.07] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(20,184,166,0.5) 0%, transparent 70%)" }}
      />

      <div className="relative max-w-[1200px] mx-auto">
        <div className="max-w-[880px] mx-auto text-center">
          <h1
            ref={headRef}
            className="scroll-reveal font-headline font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-text-primary leading-[1.05] tracking-tight"
          >
            See the month. Skip the recap. Walk in ready.
          </h1>
          <p
            ref={subRef}
            className="scroll-reveal mt-8 max-w-[680px] mx-auto text-lg md:text-xl text-text-secondary leading-relaxed"
          >
            SuppVis gives your practice a complete record of what each patient
            did between visits, pre-charted and designed to be read in under{" "}
            {PRODUCT.readMinutesWord} minutes.
          </p>
          <div ref={ctaRef} className="scroll-reveal mt-10 flex flex-col items-center gap-5">
            <a href={BOOK_DEMO_HREF} className={primaryButton}>
              Book a demo
            </a>
            <a
              href={PATIENTS_HREF}
              className="text-sm text-text-muted hover:text-text-secondary underline-offset-4 hover:underline transition-colors"
            >
              I&apos;m a patient
            </a>
          </div>
        </div>

        <div ref={vizRef} className="scroll-reveal-scale mt-16 md:mt-24 max-w-[1040px] mx-auto">
          <MediaSlot id="H01" />
        </div>
      </div>
    </section>
  );
}
