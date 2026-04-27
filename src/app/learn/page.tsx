import { Metadata } from "next";
import AminoChainDiagram from "@/components/illustrations/AminoChainDiagram";
import ReceptorBinding from "@/components/illustrations/ReceptorBinding";
import EvidencePyramid from "@/components/illustrations/EvidencePyramid";
import {
  JsonLd,
  generateLearnArticleJsonLd,
  generateBreadcrumbJsonLd,
  generateOrganizationJsonLd,
} from "@/lib/seo";

const SITE_URL = "https://peptidecodex.info";

export const metadata: Metadata = {
  title: "What Are Peptides? — Beginner's Guide",
  description:
    "Plain English guide to peptides: what they are, how they work, why people use them, and how to read the research. No jargon, no gatekeeping.",
  alternates: { canonical: `${SITE_URL}/learn/` },
  openGraph: {
    title: "What Are Peptides? — Beginner's Guide | Peptide Codex",
    description: "Plain English guide to peptides. No jargon, no gatekeeping.",
    url: `${SITE_URL}/learn/`,
    type: "article",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "What Are Peptides? — Beginner's Guide | Peptide Codex",
    description: "Plain English guide to peptides. No jargon, no gatekeeping.",
    images: [`${SITE_URL}/og-image.png`],
  },
};

const glossaryTerms = [
  { term: "Amino Acid", definition: "The building blocks of peptides and proteins. There are 20 standard amino acids that combine in different sequences to create different peptides." },
  { term: "Receptor", definition: "A protein on a cell's surface that a peptide binds to, like a lock receiving a key. This binding triggers a specific response inside the cell." },
  { term: "Half-Life", definition: "The time it takes for half of a peptide to be broken down and cleared from your body. Short half-life = frequent dosing needed." },
  { term: "Subcutaneous (SubQ)", definition: "An injection into the fat layer just under the skin. The most common administration route for peptides." },
  { term: "Bioavailability", definition: "The percentage of a substance that actually reaches the bloodstream. Oral peptides have low bioavailability because stomach acid breaks them down." },
  { term: "Angiogenesis", definition: "The formation of new blood vessels. Some peptides (like BPC-157) promote this to speed healing." },
  { term: "Secretagogue", definition: "A substance that stimulates a gland to secrete something. Growth hormone secretagogues make the pituitary release more GH." },
  { term: "Agonist", definition: "A molecule that activates a receptor to produce a biological response. GLP-1 agonists mimic the GLP-1 hormone." },
  { term: "Telomere", definition: "Protective caps on the ends of chromosomes. They shorten with age. Some peptides (like Epithalon) may help maintain them." },
  { term: "Neuropeptide", definition: "A peptide that acts on the nervous system. Examples include DSIP (sleep), Selank (anxiety), and Semax (cognition)." },
  { term: "IGF-1", definition: "Insulin-like Growth Factor 1. Produced by the liver in response to growth hormone. Many GH-related peptides are measured by their effect on IGF-1 levels." },
  { term: "In Vitro", definition: "Latin for 'in glass.' Experiments done in test tubes or petri dishes, outside a living organism. The lowest level of evidence." },
];

export default function LearnPage() {
  const breadcrumbs = [
    { name: "Home", url: SITE_URL },
    { name: "Learn", url: `${SITE_URL}/learn/` },
  ];

  return (
    <div>
      <JsonLd data={generateLearnArticleJsonLd()} />
      <JsonLd data={generateBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={generateOrganizationJsonLd()} />

      {/* Header */}
      <section className="border-b border-ink/15 pb-10">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-red">
          Primer &middot; 8 min read &middot; No PhD required
        </p>
        <h1 className="mb-4 font-mono text-display-lg font-bold leading-[1.0]">
          What Are Peptides?
        </h1>
        <p className="prose-body max-w-2xl">
          A no-jargon guide to peptides — what they are, how they work, why
          people use them, and how to read the research without getting fooled.
        </p>
      </section>

      <article className="space-y-section py-section">
        {/* Section 1 */}
        <section>
          <p className="section-label mb-3">&sect; 01 &nbsp;What is a peptide?</p>
          <p className="prose-body">
            Think of it this way: if{" "}
            <span className="font-bold text-ink">proteins are sentences</span>,
            then{" "}
            <span className="highlighter font-bold">peptides are words</span>.
          </p>
          <p className="prose-body mt-3">
            Both are made from the same alphabet —{" "}
            <span className="font-bold text-ink">amino acids</span>. Your body
            has 20 different amino acids that link together in chains. A short
            chain (under ~50 amino acids) is called a peptide. A long chain
            (50+) is called a protein.
          </p>
          <p className="prose-body mt-3">
            Your body naturally produces thousands of peptides. They act as{" "}
            <span className="font-bold text-ink">chemical messengers</span> —
            tiny signals that tell your cells what to do. Insulin (controls
            blood sugar) is a peptide. Oxytocin (the &quot;bonding hormone&quot;) is a
            peptide. Endorphins (natural painkillers) are peptides.
          </p>
          <figure className="mt-6 border-brutal-sm border-ink/30 bg-paper-white p-6">
            <div className="flex justify-center">
              <AminoChainDiagram />
            </div>
            <figcaption className="mt-4 font-mono text-[11px] text-ink-faint">
              &uarr; Four amino acids linked by peptide bonds = a tetrapeptide.
              Some peptides in this database are as short as 3 amino acids
              (GHK-Cu); others have 40+ (Semaglutide).
            </figcaption>
          </figure>
        </section>

        {/* Section 2 */}
        <section>
          <p className="section-label mb-3">&sect; 02 &nbsp;How do peptides work?</p>
          <p className="prose-body">
            Peptides work like{" "}
            <span className="font-bold text-ink">keys fitting into locks</span>.
            Your cells have receptors (the locks) on their surface. When the
            right peptide (the key) binds to a receptor, it triggers a specific
            response inside the cell.
          </p>
          <p className="prose-body mt-3">
            This is why peptides are so{" "}
            <span className="font-bold text-ink">specific</span> — each one only
            fits certain receptors. BPC-157 interacts with growth factor
            receptors (triggering tissue repair). Semaglutide fits GLP-1
            receptors (controlling appetite). Ipamorelin binds ghrelin
            receptors (releasing growth hormone).
          </p>
          <figure className="mt-6 border-brutal-sm border-ink/30 bg-paper-white p-6">
            <div className="flex justify-center">
              <ReceptorBinding />
            </div>
            <figcaption className="mt-4 font-mono text-[11px] text-ink-faint">
              &uarr; The peptide&apos;s shape must match the receptor. Wrong
              shape = no signal. Different peptides have different effects
              because they fit different locks.
            </figcaption>
          </figure>
        </section>

        {/* Section 3 */}
        <section>
          <p className="section-label mb-3">
            &sect; 03 &nbsp;Why are people interested?
          </p>
          <p className="prose-body">
            Peptides sit at the intersection of cutting-edge medicine and
            biohacking culture. Some are FDA-approved medications (semaglutide,
            tirzepatide). Others are research compounds used off-label by
            people trying to optimise their health.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              { area: "Healing & Recovery", examples: "BPC-157, TB-500, GHK-Cu", desc: "Accelerating tissue repair, reducing inflammation, wound healing." },
              { area: "Longevity & Anti-Aging", examples: "Epithalon, MOTS-c, SS-31, NAD+", desc: "Telomere maintenance, mitochondrial function, cellular repair." },
              { area: "Cognition & Mood", examples: "Semax, Selank, DSIP, PE-22-28", desc: "Memory, focus, anxiety, sleep quality, neuroprotection." },
              { area: "Body Composition", examples: "Semaglutide, Tirzepatide, CJC/Ipa", desc: "Fat loss, muscle preservation, metabolic optimisation." },
            ].map((item) => (
              <div
                key={item.area}
                className="border-brutal-sm border-ink/30 bg-paper-white p-4"
              >
                <h4 className="font-mono text-sm font-bold">{item.area}</h4>
                <p className="prose-body mt-1 text-[13px]">{item.desc}</p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-faint">
                  e.g. {item.examples}
                </p>
              </div>
            ))}
          </div>
          <div className="disclaimer-box mt-6">
            <p className="font-bold uppercase">Important distinction</p>
            <p className="mt-1 text-[12px]">
              FDA-approved peptides (like semaglutide) have gone through
              rigorous clinical trials. Most peptides in the biohacking space
              have not. &quot;Research chemical&quot; means exactly that — the
              research is ongoing and incomplete.
            </p>
          </div>
        </section>

        {/* Section 4 */}
        <section>
          <p className="section-label mb-3">
            &sect; 04 &nbsp;How to read peptide research
          </p>
          <p className="prose-body">
            Not all evidence is created equal. When someone says &quot;studies
            show...&quot;, your first question should be:{" "}
            <span className="highlighter font-bold">what kind of studies?</span>
          </p>
          <figure className="mt-6 border-brutal-sm border-ink/30 bg-paper-white p-6">
            <div className="flex justify-center">
              <EvidencePyramid />
            </div>
          </figure>
          <div className="mt-6 space-y-3">
            {[
              { level: "Meta-Analysis", color: "bg-accent-red text-white", desc: "A study of studies. Combines results from multiple trials to find patterns. The gold standard of evidence." },
              { level: "Human Trials (RCTs)", color: "bg-accent-blue text-white", desc: "Randomised controlled trials in actual humans. Double-blind, placebo-controlled trials are the most reliable." },
              { level: "Animal Studies", color: "bg-accent-purple text-white", desc: "Tested in mice, rats, rabbits. Promising but doesn't always translate to humans. Most BPC-157 data lives here." },
              { level: "In Vitro (Lab Studies)", color: "bg-ink text-paper", desc: "Done in test tubes or cell cultures. Can show a mechanism in theory, but cells in a dish aren't a human body." },
            ].map((item) => (
              <div
                key={item.level}
                className="flex items-start gap-3 border-b border-ink/10 pb-3 last:border-0"
              >
                <span className={`badge-brutal shrink-0 ${item.color}`}>
                  {item.level}
                </span>
                <p className="prose-body">{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="prose-body mt-6">
            On every peptide page, we show evidence-level badges so you always
            know how strong the science actually is. Don&apos;t let anyone sell
            you in-vitro results as proven medicine.
          </p>
        </section>

        {/* Section 5 — Glossary */}
        <section>
          <p className="section-label mb-3">&sect; 05 &nbsp;Glossary</p>
          <p className="prose-body mb-6">
            Key terms you&apos;ll see across the site. Bookmark this section.
          </p>
          <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {glossaryTerms.map((item) => (
              <div
                key={item.term}
                id={item.term.toLowerCase().replace(/\s+/g, "-")}
                className="border-b border-ink/10 pb-3"
              >
                <dt className="font-mono text-sm font-bold">{item.term}</dt>
                <dd className="prose-body mt-1 text-[13px]">
                  {item.definition}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Disclaimer */}
        <div className="disclaimer-box">
          <p className="font-bold uppercase">&#9888; Informational only</p>
          <p className="mt-1 text-[12px]">
            This guide is educational. It is not medical advice. Always consult
            a qualified clinician before making any health decision.
          </p>
        </div>
      </article>
    </div>
  );
}
