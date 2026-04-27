import { Metadata } from "next";

const SITE_URL = "https://peptidecodex.info";

export const metadata: Metadata = {
  title: "Peptide Catalogue — All 30 Peptides",
  description:
    "Browse all 30 peptides in the database. Filter by category, sort by trending score, research count, or community experiences. The complete peptide reference.",
  alternates: { canonical: `${SITE_URL}/peptides/` },
  openGraph: {
    title: "Peptide Catalogue | Peptide Codex",
    description: "Browse all 30 peptides. Filter by category, sort by what matters.",
    url: `${SITE_URL}/peptides/`,
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Peptide Catalogue | Peptide Codex",
    description: "Browse all 30 peptides. Filter by category, sort by what matters.",
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default function PeptidesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
