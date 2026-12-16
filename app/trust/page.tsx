// DRAFT FOR ATTORNEY REVIEW. Counsel reviews this page before merge (plan
// section 7). This is not legal advice. The Data handling block (plan page 5,
// section 6) is intentionally omitted until Harkos and counsel confirm the
// exact wording.
import type { Metadata } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { Reveal, SectionDivider, SectionHeading, primaryButton, secondaryButton } from "../components/ui";
import { BOOK_DEMO_HREF, EVIDENCE_HREF } from "../lib/site";

const TITLE = "Clinical rules - SuppVis";
const DESCRIPTION =
  "What SuppVis will and will not do. The clinician is in charge; SuppVis organizes the record.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://suppvis.health/trust",
    siteName: "SuppVis",
    type: "website",
  },
  alternates: { canonical: "/trust" },
};

const RULES: { id: string; title: string; points: string[] }[] = [
  {
    id: "clinician",
    title: "The clinician is in charge.",
    points: [
      "SuppVis does not diagnose.",
      "It never recommends a medication, a dose or a plan item.",
      "It organizes the record.",
    ],
  },
  {
    id: "fixed-rules",
    title: "Fixed rules, not AI ranking.",
    points: ["The order of the review list is set by fixed clinical rules, safety first."],
  },
  {
    id: "honest-data",
    title: "Honest data.",
    points: [
      "A day with no log is never counted as a skip.",
      "Associations are timing in the patient's own record, not causation.",
      "Device data is labeled by source and never blended across vendors.",
    ],
  },
  {
    id: "medications",
    title: "Medications.",
    points: ["Logged for interaction flags and analysis context only."],
  },
  {
    id: "patient-side",
    title: "Patient-side restraint.",
    points: [
      "Patients see no scores of good or bad, no forecasts and no cause words.",
      "Pattern finding belongs to the clinician.",
    ],
  },
];

export default function TrustPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="relative pt-32 pb-16 md:pt-44 md:pb-20 px-6 overflow-hidden">
          <div
            className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] rounded-full opacity-[0.07] pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(20,184,166,0.5) 0%, transparent 70%)" }}
          />
          <div className="relative max-w-[860px] mx-auto text-center">
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-6">Clinical rules</p>
            <h1 className="font-headline font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-text-primary leading-[1.05] tracking-tight">
              What SuppVis will and will not do.
            </h1>
          </div>
        </section>

        <section className="relative pb-24 md:pb-32 px-6">
          <div className="max-w-[1000px] mx-auto divide-y divide-white/[0.06] border-y border-white/[0.06]">
            {RULES.map((r, i) => (
              <Reveal
                key={r.id}
                delay={i * 0.05}
                className="grid grid-cols-1 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] gap-4 md:gap-10 py-10"
              >
                <h2 id={r.id} className="font-headline font-bold text-2xl text-text-primary scroll-mt-24">
                  {r.title}
                </h2>
                <ul className="space-y-3">
                  {r.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[16px] text-text-secondary leading-relaxed">
                      <span className="mt-[10px] w-1.5 h-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="relative py-24 md:py-32 px-6 bg-bg-secondary/40">
          <SectionDivider />
          <div className="relative max-w-[760px] mx-auto text-center">
            <SectionHeading>See the rules at work.</SectionHeading>
            <Reveal delay={0.1}>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href={BOOK_DEMO_HREF} className={primaryButton}>
                  Book a demo
                </a>
                <a href={EVIDENCE_HREF} className={secondaryButton}>
                  See the evidence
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
