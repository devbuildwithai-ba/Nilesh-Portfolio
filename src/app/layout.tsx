import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nilesh Vispute | Senior Business Analyst — BFSI & FinTech Transformation",
  description:
    "Portfolio of Nilesh Vispute — Business Analyst specializing in Digital Lending (LOS/LMS), Capital Markets (TalkOptions), requirements engineering, and process optimization.",
  keywords: [
    "Nilesh Vispute",
    "Business Analyst",
    "Digital Lending",
    "Loan Origination Systems LOS",
    "Loan Management Systems LMS",
    "FinTech",
    "Capital Markets",
    "TalkOptions",
    "Process Optimization",
    "Requirements Engineering",
    "Motilal Oswal Home Finance",
    "Algo Analytiq",
  ],
  authors: [{ name: "Nilesh Vispute" }],
  openGraph: {
    title: "Nilesh Vispute | Senior Business Analyst",
    description:
      "Transforming complex banking and capital market workflows into scalable, automated digital solutions.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-slate-900 antialiased selection:bg-blue-600 selection:text-white">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
