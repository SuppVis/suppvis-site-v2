import type { Metadata } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { Reveal, SectionDivider, SectionHeading, TealRule, primaryButton } from "../components/ui";
import { ArrowLink } from "../components/ScreenSection";
import { BOOK_DEMO_HREF, RESEARCH_HREF } from "../lib/site";
import KnowledgeLayers from "./sections/KnowledgeLayers";

// Plan: docs/WEBSITE_PLAN_v3.md, page 4. Figures come from app/lib/stats.ts;
// live /research figures win wherever the two overlap.
const TITLE = "Evidence - SuppVis";
const DESCRIPTION =
  "A research platform before it is an app. Reviewed knowledge layers behind every screen, each finding traced to a cited source.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://suppvis.health/evidence",
    siteName: "SuppVis",
    type: "website",
  },
  alternates: { canonical: "/evidence" },
};

const HANDLING = [
  { title: "Human and animal evidence kept apart.", body: "Animal and mechanistic findings never stand in for human data." },
  { title: "Dosing as studied and reported.", body: "Doses appear as the studies reported them, never as a suggestion." },
  { title: "Regulatory status quoted from source.", body: "Status is quoted, not paraphrased." },
  { title: "Thin evidence shown as thin.", body: "When the evidence is limited, SuppVis says so." },
];

const AI_POINTS = [
  "It never scrapes the open web, Reddit or social media.",
  "Answers come from the reviewed evidence base and the patient's own context, with a source behind every statement.",
  "The AI writes the language, never the facts.",
];

export default function EvidencePage() {
  return (
    <>
      <Nav />
      <main>
        <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 px-6 overflow-hidden">
          <div
            className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] rounded-full opacity-[0.07] pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(20,184,166,0.5) 0%, transparent 70%)" }}
          />
          <div className="relative max-w-[880px] mx-auto text-center">
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-6">Evidence</p>
            <h1 className="font-headline font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-text-primary leading-[1.05] tracking-tight">
              A research platform before it is an app.
            </h1>
            <p className="mt-8 max-w-[660px] mx-auto text-lg md:text-xl text-text-secondary leading-relaxed">
              Reviewed knowledge layers behind every screen, each finding traced
              to a cited source. The clinician draws the conclusions.
            </p>
          </div>
        </section>

        <KnowledgeLayers />

        <section id="handling" className="relative py-24 md:py-32 px-6 bg-bg-secondary/40 scroll-mt-20">
          <SectionDivider />
          <div className="max-w-[1200px] mx-auto">
            <div className="max-w-[820px]">
              <TealRule />
              <SectionHeading>How evidence is handled.</SectionHeading>
            </div>
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {HANDLING.map((h, i) => (
                <Reveal key={h.title} delay={i * 0.08}>
                  <div className="h-full rounded-3xl bg-bg-primary border border-white/5 p-7">
                    <h3 className="font-headline font-bold text-lg text-text-primary">{h.title}</h3>
                    <p className="mt-2.5 text-[14.5px] text-text-secondary leading-relaxed">{h.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="ai" className="relative py-24 md:py-32 px-6 scroll-mt-20">
          <SectionDivider />
          <div className="max-w-[900px] mx-auto">
            <TealRule />
            <SectionHeading>An AI you can trust.</SectionHeading>
            <ul className="mt-10 space-y-4">
              {AI_POINTS.map((p, i) => (
                <li key={p}>
                  <Reveal delay={i * 0.08} className="flex gap-4 text-lg text-text-secondary leading-relaxed">
                    <span className="mt-[11px] w-2 h-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{p}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="browse" className="relative py-24 md:py-32 px-6 bg-bg-secondary/40 scroll-mt-20">
          <SectionDivider />
          <div className="max-w-[760px] mx-auto text-center">
            <SectionHeading>Browse it.</SectionHeading>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg text-text-secondary leading-relaxed">
                The research library is public. Look up any supplement or habit
                and see the studies behind it.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
                <ArrowLink href={RESEARCH_HREF}>Open the research library</ArrowLink>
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
