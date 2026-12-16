import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SuppVis | See the month between visits",
  description:
    "A complete record of what each patient did between visits, pre-charted for the clinician. Patients follow their plan in an app that takes seconds a day.",
  openGraph: {
    title: "SuppVis | See the month between visits",
    description:
      "A complete record of what each patient did between visits, pre-charted for the clinician. Patients follow their plan in an app that takes seconds a day.",
    url: "https://suppvis.health/",
    siteName: "SuppVis",
    type: "website",
  },
  metadataBase: new URL("https://suppvis.health"),
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Outfit:wght@700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>{children}</body>
    </html>
  );
}
