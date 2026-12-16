import type { Metadata } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import FoundingPracticeForm from "../_home/FoundingPracticeForm";
import { PRODUCT } from "../lib/stats";

// Destination for "Book a demo" (plan page 6). Once the real calendar link
// exists, set BOOK_DEMO_HREF in app/lib/site.ts. The existing noindex stays
// until the merge decision.
export const metadata: Metadata = {
  title: "Book a demo - SuppVis",
  robots: { index: false, follow: false },
};

const COVERS = [
  "The Patients roster",
  "One sample patient's Overview",
  "Copy to chart",
  "The patient app",
];

export default function DemoPage() {
  return (
    <>
      <Nav />
      <main className="pt-40 pb-32 px-6">
        <div className="max-w-[760px] mx-auto">
          <div className="text-center">
            <div className="h-1 w-10 rounded-full bg-accent mx-auto mb-8" />
            <h1 className="font-headline font-extrabold text-4xl sm:text-5xl text-text-primary leading-tight">
              Book a demo
            </h1>
            <p className="mt-6 text-lg text-text-secondary leading-relaxed">
              {PRODUCT.demoMinutes} minutes with a sample patient.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-3xl bg-bg-secondary border border-white/5 p-7">
              <h2 className="font-headline font-bold text-xl text-text-primary">What it covers</h2>
              <ul className="mt-4 space-y-2.5">
                {COVERS.map((c) => (
                  <li key={c} className="flex gap-3 text-[15px] text-text-secondary">
                    <span className="mt-[9px] w-1.5 h-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-bg-secondary border border-white/5 p-7">
              <h2 className="font-headline font-bold text-xl text-text-primary">Who should attend</h2>
              <p className="mt-4 text-[15px] text-text-secondary leading-relaxed">
                The clinician, plus your front desk lead. Inviting patients is
                the front desk&apos;s part, so it helps to see it together.
              </p>
            </div>
          </div>

          <div className="mt-14 rounded-3xl bg-bg-secondary border border-accent/15 p-6 sm:p-10">
            <h2 className="font-headline font-bold text-2xl text-text-primary text-center">
              Tell us about your practice
            </h2>
            <p className="mt-3 mb-8 text-center text-text-secondary">
              We&apos;ll reach out to find a time, and you can become a founding
              practice.
            </p>
            <FoundingPracticeForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
