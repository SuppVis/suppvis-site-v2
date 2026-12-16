import type { Metadata } from "next";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import ClinicsHero from "./_home/sections/ClinicsHero";
import BlindSpot from "./_home/sections/BlindSpot";
import PracticeSteps from "./_home/sections/PracticeSteps";
import LoopStrip from "./_home/sections/LoopStrip";
import TwoExperiences from "./_home/sections/TwoExperiences";
import SeeTiles from "./_home/sections/SeeTiles";
import EvidenceStrip from "./_home/sections/EvidenceStrip";
import ClinicianInCharge from "./_home/sections/ClinicianInCharge";
import WhyPractices from "./_home/sections/WhyPractices";
import ClinicsCta from "./_home/sections/ClinicsCta";
import { PRODUCT } from "./lib/stats";

// Plan: docs/WEBSITE_PLAN_v3.md, page 1. Preview only until every gate in
// plan section 7 is cleared. The boundary statement renders from Footer.
const TITLE = "SuppVis for Practices | See the month between visits";
const DESCRIPTION = `A complete record of what each patient did between visits, delivered pre-charted and designed to be read in under ${PRODUCT.readMinutesWord} minutes.`;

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
        <BlindSpot />
        <PracticeSteps />
        <LoopStrip />
        <TwoExperiences />
        <SeeTiles />
        <EvidenceStrip />
        <ClinicianInCharge />
        <WhyPractices />
        <ClinicsCta />
      </main>
      <Footer />
    </>
  );
}
