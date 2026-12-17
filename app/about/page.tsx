import type { Metadata } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import AboutHero from "./sections/AboutHero";
import WhyWeBuiltIt from "./sections/WhyWeBuiltIt";
import WhatWeBelieve from "./sections/WhatWeBelieve";
import FounderProfiles from "./sections/FounderProfiles";
import AboutCta from "./sections/AboutCta";

// Plan: docs/v4/Website_Plan_v4_Company_Demo_Approved_2026-12-16.md. Founder
// bios are untouched in this build; Tanner and Connor rewrite them.
const TITLE = "About SuppVis | Built by two brothers who needed this to exist";
const DESCRIPTION =
  "SuppVis was built by two brothers to give the clinician the whole month between visits, built on evidence, not the open internet.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://suppvis.health/about",
  },
  twitter: {
    title: TITLE,
    description: DESCRIPTION,
  },
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <AboutHero />
        <WhyWeBuiltIt />
        <WhatWeBelieve />
        <FounderProfiles />
        <AboutCta />
      </main>
      <Footer />
    </>
  );
}
