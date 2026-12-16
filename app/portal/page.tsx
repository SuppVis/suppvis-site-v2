import type { Metadata } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { Reveal, SectionDivider, SectionHeading, primaryButton, secondaryButton } from "../components/ui";
import { BOOK_DEMO_HREF, FOUNDING_FORM_HREF } from "../lib/site";
import { PRODUCT } from "../lib/stats";
import RecordGrid from "../components/RecordGrid";
import Questions from "./sections/Questions";
import { ComingNext, NeverDoes } from "./sections/NeverAndNext";

// Plan: docs/WEBSITE_PLAN_v3.md, page 2, laid out per
// docs/WEBSITE_LAYOUT_PLAN_v3_1.md section 4 (question-led). Product-description present tense
// only; the portal runs on sample data today.
const TITLE = "The portal - SuppVis";
const DESCRIPTION =
  "Everything a patient lived between visits, on one screen. Read it, copy it to the chart, confirm the plan.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://suppvis.health/portal",
    siteName: "SuppVis",
    type: "website",
  },
  alternates: { canonical: "/portal" },
};

export default function PortalPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 px-6 overflow-hidden">
          <div
            className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] rounded-full opacity-[0.07] pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(20,184,166,0.5) 0%, transparent 70%)" }}
          />
          <div className="relative max-w-[900px] mx-auto text-center">
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-6">The portal</p>
            <h1 className="font-headline font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-text-primary leading-[1.05] tracking-tight">
              Everything a patient lived between visits, on one screen.
            </h1>
            <p className="mt-8 max-w-[640px] mx-auto text-lg md:text-xl text-text-secondary leading-relaxed">
              Read it, copy it to the chart, confirm the plan.
            </p>
            <div className="mt-10 flex justify-center">
              <a href={BOOK_DEMO_HREF} className={primaryButton}>
                Book a demo
              </a>
            </div>
          </div>
        </section>

        <Questions />
        <RecordGrid />
        <NeverDoes />
        <ComingNext />

        <section className="relative py-24 md:py-32 px-6 bg-bg-secondary/40 overflow-hidden">
          <SectionDivider />
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] opacity-[0.06] pointer-events-none"
            style={{ background: "radial-gradient(ellipse, rgba(20,184,166,0.6) 0%, transparent 70%)" }}
          />
          <div className="relative max-w-[760px] mx-auto text-center">
            <SectionHeading>See it with a sample patient.</SectionHeading>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg text-text-secondary leading-relaxed">
                Book a demo and see the portal with a sample patient in{" "}
                {PRODUCT.demoMinutes} minutes.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href={BOOK_DEMO_HREF} className={primaryButton}>
                  Book a demo
                </a>
                <a href={FOUNDING_FORM_HREF} className={secondaryButton}>
                  Become a founding practice
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
