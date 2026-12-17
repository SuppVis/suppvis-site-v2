import type { Metadata } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { Reveal, SectionDivider, SectionHeading, TealRule, primaryButton } from "../components/ui";
import { ArrowLink } from "../components/ScreenSection";
import { BOOK_DEMO_HREF, PORTAL_ASSISTANT_HREF, RESEARCH_HREF } from "../lib/site";
import { FROM_EXEC_SUMMARY, LIVE_RESEARCH } from "../lib/stats";
import KnowledgeLayers from "./sections/KnowledgeLayers";

// Plan: docs/v4/Website_Plan_v4_Evidence_Approved_2026-12-16.md. Figures come
// from app/lib/stats.ts; live /research figures win wherever the two overlap.
// The site does not say who reviews the evidence.
const TITLE = "Evidence - SuppVis";
const DESCRIPTION =
  "A research platform before it is an app. Every screen in SuppVis sits on curated evidence, and every finding is traced to a cited source.";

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

const HERO_NUMBERS = [
  { value: LIVE_RESEARCH.studies, label: "studies indexed" },
  { value: LIVE_RESEARCH.highQualityStudies, label: "randomized trials, meta-analyses and systematic reviews" },
  { value: `${FROM_EXEC_SUMMARY.evidenceClaims}+`, label: "evidence claims" },
];

const HANDLING = [
  "Human and animal evidence are kept apart.",
  "Dosing is shown as studied and never suggested.",
  "Thin evidence is shown as thin.",
  "Regulatory status is quoted from the source, word for word.",
  "Every finding links to its source.",
];

const SOURCES = [
  "PubMed",
  "Europe PMC",
  "ClinicalTrials.gov",
  "FDA drug labels",
  "NIH medication and supplement databases",
];

const NEVER_SOURCES = ["The open web", "Reddit", "Social media", "Brand marketing"];

export default function EvidencePage() {
  return (
    <>
      <Nav />
      <main>
        <section className="relative pt-32 pb-24 md:pt-44 md:pb-32 px-6 overflow-hidden">
          <div
            className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] rounded-full opacity-[0.07] pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(20,184,166,0.5) 0%, transparent 70%)" }}
          />
          <div className="relative max-w-[1100px] mx-auto">
            <div className="max-w-[880px] mx-auto text-center">
              <p className="text-sm font-medium text-accent uppercase tracking-widest mb-6">Evidence</p>
              <h1 className="font-headline font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-text-primary leading-[1.05] tracking-tight">
                A research platform before it is an app.
              </h1>
              <p className="mt-8 max-w-[660px] mx-auto text-lg md:text-xl text-text-secondary leading-relaxed">
                Every screen in SuppVis sits on curated evidence, and every
                finding is traced to a cited source.
              </p>
            </div>
            <dl className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-5">
              {HERO_NUMBERS.map((n) => (
                <div key={n.label} className="rounded-3xl bg-bg-secondary border border-white/5 p-8 text-center">
                  <dt className="sr-only">{n.label}</dt>
                  <dd className="font-headline font-extrabold text-4xl sm:text-5xl text-text-primary tabular-nums tracking-tight">
                    {n.value}
                  </dd>
                  <dd className="mt-3 text-[15px] text-text-secondary">{n.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <KnowledgeLayers />

        <section id="handling" className="relative py-24 md:py-32 px-6 bg-bg-secondary/40 scroll-mt-20">
          <SectionDivider />
          <div className="max-w-[900px] mx-auto">
            <TealRule />
            <SectionHeading>How we handle evidence.</SectionHeading>
            <ul className="mt-10 space-y-4">
              {HANDLING.map((p, i) => (
                <li key={p}>
                  <Reveal delay={i * 0.06} className="flex gap-4 text-lg text-text-secondary leading-relaxed">
                    <span className="mt-[11px] w-2 h-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{p}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="sources" className="relative py-24 md:py-32 px-6 scroll-mt-20">
          <SectionDivider />
          <div className="max-w-[1000px] mx-auto">
            <TealRule />
            <SectionHeading>Where it comes from.</SectionHeading>
            <Reveal delay={0.1} className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-3xl bg-bg-secondary border border-accent/20 p-7 sm:p-8">
                <p className="text-[10px] uppercase tracking-[0.15em] text-accent">Sources</p>
                <ul className="mt-4 space-y-2.5">
                  {SOURCES.map((s) => (
                    <li key={s} className="flex gap-3 text-[16px] text-text-primary">
                      <span className="mt-[10px] w-1.5 h-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl bg-bg-secondary border border-white/5 p-7 sm:p-8">
                <p className="text-[10px] uppercase tracking-[0.15em] text-text-muted">Never</p>
                <ul className="mt-4 space-y-2.5">
                  {NEVER_SOURCES.map((s) => (
                    <li key={s} className="flex gap-3 text-[16px] text-text-secondary">
                      <span className="mt-[10px] w-1.5 h-1.5 shrink-0 rounded-full bg-text-muted" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="ai" className="relative py-24 md:py-32 px-6 bg-bg-secondary/40 scroll-mt-20">
          <SectionDivider />
          <div className="max-w-[900px] mx-auto">
            <TealRule />
            <SectionHeading>The same evidence answers your questions.</SectionHeading>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg md:text-xl text-text-secondary leading-relaxed">
                SuppVis AI answers from this evidence, applied to each
                patient&apos;s record.
              </p>
              <div className="mt-8">
                <ArrowLink href={PORTAL_ASSISTANT_HREF}>See the clinical assistant</ArrowLink>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="browse" className="relative py-24 md:py-32 px-6 scroll-mt-20">
          <SectionDivider />
          <div className="max-w-[900px] mx-auto">
            <TealRule />
            <SectionHeading>Browse it yourself.</SectionHeading>
            <Reveal delay={0.1}>
              <div className="mt-8">
                <ArrowLink href={RESEARCH_HREF}>Open the research library</ArrowLink>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="relative py-24 md:py-32 px-6 bg-bg-secondary/40 overflow-hidden">
          <SectionDivider />
          <div className="relative max-w-[760px] mx-auto text-center">
            <SectionHeading>See it with a sample patient.</SectionHeading>
            <Reveal delay={0.1}>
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
