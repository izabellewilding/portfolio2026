import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Izabelle Wilding — Frontend Engineer & UX Designer",
  description:
    "Portfolio of Izabelle Wilding, a Bristol-based frontend engineer and UX designer building scalable, user-centric web solutions with Next.js, React, and Sanity CMS.",
  openGraph: {
    title: "Izabelle Wilding — Frontend Engineer & UX Designer",
    description:
      "4+ years shipping frontend work across fintech, climate tech, and agency roles — from Qvara and Sanity CMS builds to Playwright-tested SaaS UI.",
    url: "https://www.izzywilding.com/",
    siteName: "Izabelle Wilding",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
