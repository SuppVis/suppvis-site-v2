// Plan: docs/v4/Website_Plan_v4_ClinicalRules_Approved_2026-12-16.md. The
// canonical list of SuppVis rules; the portal "What it never does" list links
// here. Not legal advice. Gate: confirm the clinical assistant never suggests
// a supplement, peptide or habit for a plan; if it does, the third line of
// "will never do" and of "The AI" change before publish.
import type { Metadata } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { Reveal, SectionDivider, SectionHeading, primaryButton } from "../components/ui";
import { BOOK_DEMO_HREF } from "../lib/site";
import { PRODUCT } from "../lib/stats";
import { DATA_STATEMENT } from "../lib/dataStatement";

const TITLE = "Clinical rules - SuppVis";
const DESCRIPTION =
  "Built to support your judgment, never replace it. The rules SuppVis follows, and the ones it will never break.";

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
    id: "never",
    title: "What SuppVis will never do.",
    points: [
      "Diagnose.",
      "Recommend a medication, a dose, or skipping one.",
      "Recommend a supplement, peptide or habit for a plan; that's your call.",
      "Color a result good or bad.",
      "Write to your EHR.",
    ],
  },
  {
    id: "review-list",
    title: "How the review list is ordered.",
    points: [
      "Fixed clinical rules, never AI.",
      "Always in this order: safety readings and interaction flags, then items waiting on you, then values outside reference range, then logged deviations from the plan.",
      `Capped at ${PRODUCT.reviewListCapWord}, so the list stays readable.`,
    ],
  },
  {
    id: "honest-data",
    title: "Honest data.",
    points: [
      "A day with no log is not a skip; it is shown as not logged.",
      "Associations are timing, not cause; each carries a confidence label, and medications are held constant.",
      `“Usual” means this patient's usual: the middle range of their own prior ${PRODUCT.usualRangeDays} days, not a population average.`,
      "Device data is labeled by source and never blended across vendors.",
      "Labs appear exactly as the lab printed them.",
    ],
  },
  {
    id: "medications",
    title: "Medications.",
    points: [
      "Logged for interaction flags and context only.",
      "Prescriptions never get an effect score or an adherence percent.",
      "SuppVis never advises on a medication.",
    ],
  },
  {
    id: "patients",
    title: "What patients see, and what they don't.",
    points: [
      "They see their own record against their own usual range.",
      "They don't see grades, BMI, calorie counts, cycle predictions, or correlations and cause words; finding patterns is the clinician's job, in the portal.",
      "Nothing sensitive ever appears in a notification.",
    ],
  },
  {
    id: "ai",
    title: "The AI.",
    points: [
      "It answers from the evidence base, applied to this patient's record.",
      "It cites a source for every statement and says when the evidence is thin.",
      "It never recommends a medication, a dose or a plan item.",
      "The AI writes the words; the facts come from the evidence.",
    ],
  },
  // DRAFT FOR ATTORNEY REVIEW. Section 8: the same approved statement as the
  // For practices FAQ, with the same three publish checks. Text and gates
  // live in app/lib/dataStatement.ts. No visible banner.
  {
    id: "patient-data",
    title: "Patient data, today and at launch.",
    points: [DATA_STATEMENT],
  },
];

export default function TrustPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="relative pt-32 pb-16 md:pt-44 md:pb-24 px-6 overflow-hidden">
          <div
            className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] rounded-full opacity-[0.07] pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(20,184,166,0.5) 0%, transparent 70%)" }}
          />
          <div className="relative max-w-[860px] mx-auto text-center">
            <p className="text-sm font-medium text-accent uppercase tracking-widest mb-6">Clinical rules</p>
            <h1 className="font-headline font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-text-primary leading-[1.05] tracking-tight">
              Built to support your judgment, never replace it.
            </h1>
            <p className="mt-8 max-w-[640px] mx-auto text-lg md:text-xl text-text-secondary leading-relaxed">
              The rules SuppVis follows, and the ones it will never break.
            </p>
          </div>
        </section>

        <section className="relative pb-24 md:pb-32 px-6">
          <div className="max-w-[1000px] mx-auto divide-y divide-white/[0.06] border-y border-white/[0.06]">
            {RULES.map((r, i) => (
              <Reveal
                key={r.id}
                delay={Math.min(i, 3) * 0.05}
                className="grid grid-cols-1 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] gap-4 md:gap-10 py-10 md:py-12"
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
