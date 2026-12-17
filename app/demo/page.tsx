import type { Metadata } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import FoundingPracticeForm from "../_home/FoundingPracticeForm";
import { PRODUCT } from "../lib/stats";

// Plan: docs/v4/Website_Plan_v4_Company_Demo_Approved_2026-12-16.md. Once the
// real calendar link exists, set BOOK_DEMO_HREF in app/lib/site.ts. The
// existing noindex stays; Tanner removes it at merge.
export const metadata: Metadata = {
  title: "Book a demo - SuppVis",
  robots: { index: false, follow: false },
};

const SHOW = [
  "The patient roster",
  "One patient's month on the Overview",
  "Copy to chart",
  "Asking the assistant a question about that patient",
  "The patient's app",
];

export default function DemoPage() {
  return (
    <>
      <Nav />
      <main className="pt-40 pb-32 px-6">
        <div className="max-w-[760px] mx-auto">
          <div className="text-center">
            <div className="h-1 w-10 rounded-full bg-accent mx-auto mb-8" />
            <h1 className="font-headline font-extrabold text-4xl sm:text-5xl md:text-6xl text-text-primary leading-[1.05] tracking-tight">
              See it with a sample patient.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-text-secondary leading-relaxed">
              {PRODUCT.demoMinutes} minutes, on video, with our team.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="rounded-3xl bg-bg-secondary border border-white/5 p-7">
              <h2 className="font-headline font-bold text-xl text-text-primary">What we&apos;ll show you</h2>
              <ul className="mt-4 space-y-2.5">
                {SHOW.map((c) => (
                  <li key={c} className="flex gap-3 text-[15px] text-text-secondary">
                    <span className="mt-[9px] w-1.5 h-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-bg-secondary border border-white/5 p-7">
              <h2 className="font-headline font-bold text-xl text-text-primary">Who should join</h2>
              <p className="mt-4 text-[15px] text-text-secondary leading-relaxed">
                The clinician, plus whoever runs your front desk. Invites start
                with them.
              </p>
            </div>
          </div>

          <div className="mt-16 rounded-3xl bg-bg-secondary border border-accent/15 p-6 sm:p-10">
            <h2 className="mb-8 font-headline font-bold text-2xl text-text-primary text-center">
              Tell us about your practice
            </h2>
            <FoundingPracticeForm />
          </div>
          <p className="mt-6 text-center text-sm text-text-muted leading-relaxed">
            Demos use sample data. No real patient information is shown or needed.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
