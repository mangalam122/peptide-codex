import type { Metadata } from "next";
import { Space_Mono, DM_Sans, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Peptide Codex — The Open Peptide Reference",
    template: "%s | Peptide Codex",
  },
  description:
    "An independent research archive for 30 peptides. Community reports, peer-reviewed papers, and plain-English summaries. Updated daily.",
  metadataBase: new URL("https://peptidecodex.info"),
  alternates: { canonical: "https://peptidecodex.info/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Peptide Codex",
    images: [
      { url: "https://peptidecodex.info/og-image.png", width: 1200, height: 630 },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@peptidecodex",
  },
};

// Inline script to set dark class before paint to prevent flash
const themeScript = `
(function(){
  try {
    var t = localStorage.getItem('theme');
    if (t === 'dark' || (!t && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    }
  } catch(e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceMono.variable} ${dmSans.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-paper font-mono text-ink antialiased">
        <NavBar />
        <main className="mx-auto max-w-6xl px-5 py-8 md:px-gutter md:py-12">
          {children}
        </main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
