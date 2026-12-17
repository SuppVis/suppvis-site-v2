import type { Metadata } from "next";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import ClinicsHero from "./_home/sections/ClinicsHero";
import EvidenceStrip from "./_home/sections/EvidenceStrip";
import BlindSpot from "./_home/sections/BlindSpot";
import ValueProps from "./_home/sections/ValueProps";
import PracticeSteps from "./_home/sections/PracticeSteps";
import BuiltFor from "./_home/sections/BuiltFor";
import Faq from "./_home/sections/Faq";
import ClinicsCta from "./_home/sections/ClinicsCta";
import { PRODUCT } from "./lib/stats";

// Plan: docs/v4/Website_Plan_v4_ForPractices_Approved_2026-12-16.md. A
// value-led page with one product visual (hero). Screen depth lives on
// /portal and /patients. The boundary statement renders from Footer.
const TITLE = "SuppVis for Practices | See the month between visits";
const DESCRIPTION = `SuppVis gives your practice a complete record of what each patient did between visits, pre-charted and designed to be read in under ${PRODUCT.readMinutesWord} minutes.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://suppvis.health/",
    siteName: "SuppVis",
    type: "website",
  },
  twitter: {
    title: TITLE,
    description: DESCRIPTION,
  },
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <ClinicsHero />
        <EvidenceStrip />
        <BlindSpot />
        <ValueProps />
        <PracticeSteps />
        <BuiltFor />
        <Faq />
        <ClinicsCta />
      </main>
      <Footer />
    </>
  );
}
