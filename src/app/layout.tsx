import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Peptide Codex — The Raw Science Database",
    template: "%s | Peptide Codex",
  },
  description:
    "Community-driven peptide database. Real experiences from Reddit & X, simplified research papers, trending data. The punk zine of peptide science.",
  metadataBase: new URL("https://peptidecodex.com"),
  alternates: { canonical: "https://peptidecodex.com/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Peptide Codex",
    images: [{ url: "https://peptidecodex.com/og-image.png", width: 1200, height: 630 }],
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <NavBar />
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
