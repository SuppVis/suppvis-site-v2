import type { Metadata } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import WaitlistClose from "../components/WaitlistClose";
import MediaSlot from "../components/MediaSlot";
import { primaryButton } from "../components/ui";
import { BOOK_DEMO_HREF } from "../lib/site";
import Pairs from "./sections/Pairs";
import { HealthHub, LivedWith } from "./sections/Standalone";
import HowYouGetIt from "./sections/HowYouGetIt";

// Plan: docs/v4/Website_Plan_v4_Patients_Approved_2026-12-16.md. Patients get
// SuppVis through their practice; the consumer beta waitlist is one pointer.
// No correlation, association or cause words on this page.
const TITLE = "The patient app - SuppVis";
const DESCRIPTION =
  "Your clinician's plan, in your pocket. One place to follow your routine, log what your clinician asked you to track, and see it all over time.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://suppvis.health/patients",
    siteName: "SuppVis",
    type: "website",
  },
  alternates: { canonical: "/patients" },
};

export default function PatientsPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 px-6 overflow-hidden">
          <div
            className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] rounded-full opacity-[0.07] pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(20,184,166,0.5) 0%, transparent 70%)" }}
          />
          <div className="relative max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-14 items-center">
            <div className="text-center lg:text-left min-w-0">
              <p className="text-sm font-medium text-accent uppercase tracking-widest mb-6">The patient app</p>
              <h1 className="font-headline font-extrabold text-4xl sm:text-5xl md:text-6xl text-text-primary leading-[1.05] tracking-tight">
                Your clinician&apos;s plan, in your pocket.
              </h1>
              <p className="mt-8 max-w-[600px] mx-auto lg:mx-0 text-lg md:text-xl text-text-secondary leading-relaxed">
                One place to follow your routine, log what your clinician asked
                you to track, and see it all over time.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a href={BOOK_DEMO_HREF} className={primaryButton}>
                  Book a demo
                </a>
                <a
                  href="#how-you-get-it"
                  className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
                >
                  How you get it &darr;
                </a>
              </div>
            </div>
            <div className="min-w-0">
              <MediaSlot id="A00" />
            </div>
          </div>
        </section>

        <Pairs />
        <LivedWith />
        <HealthHub />
        <HowYouGetIt />

        {/* Consumer beta waitlist: existing form and handler, anchor #waitlist */}
        <WaitlistClose />
      </main>
      <Footer />
    </>
  );
}
