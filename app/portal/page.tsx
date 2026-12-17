import type { Metadata } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import MediaSlot from "../components/MediaSlot";
import { Reveal, SectionDivider, SectionHeading, primaryButton } from "../components/ui";
import { BOOK_DEMO_HREF } from "../lib/site";
import { PRODUCT } from "../lib/stats";
import { IntoTheChart, QuestionsOneToSix, WhatElseChanged } from "./sections/Questions";
import Assistant from "./sections/Assistant";
import { ComingNext, NeverDoes } from "./sections/NeverAndNext";

// Plan: docs/v4/Website_Plan_v4_Portal_Approved_2026-12-16.md. Question-led;
// the portal runs on sample data today.
const TITLE = "The portal - SuppVis";
const DESCRIPTION =
  "Everything a patient lived between visits, on one screen. Read it in minutes, copy it to your chart, confirm the plan.";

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
        <section className="relative pt-32 pb-24 md:pt-44 md:pb-32 px-6 overflow-hidden">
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
              Read it in minutes, copy it to your chart, confirm the plan.
            </p>
            <div className="mt-10 flex justify-center">
              <a href={BOOK_DEMO_HREF} className={primaryButton}>
                Book a demo
              </a>
            </div>
          </div>
          <div className="relative mt-16 md:mt-24 max-w-[1040px] mx-auto">
            <MediaSlot id="P00" />
          </div>
        </section>

        <QuestionsOneToSix />
        <WhatElseChanged />
        <IntoTheChart />
        <Assistant />
        <NeverDoes />
        <ComingNext />

        <section className="relative py-24 md:py-32 px-6 bg-bg-secondary/40 overflow-hidden">
          <SectionDivider />
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] opacity-[0.06] pointer-events-none"
            style={{ background: "radial-gradient(ellipse, rgba(20,184,166,0.6) 0%, transparent 70%)" }}
          />
          <div className="relative max-w-[760px] mx-auto text-center">
            <SectionHeading>Book a demo.</SectionHeading>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg text-text-secondary leading-relaxed">
                See it with a sample patient in {PRODUCT.demoMinutes} minutes.
              </p>
              <div className="mt-10 flex justify-center">
                <a href={BOOK_DEMO_HREF} className={primaryButton}>
                  Book a demo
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
