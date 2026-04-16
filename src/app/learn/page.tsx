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

const SITE_URL = "https://peptidecodex.com";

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
    <div className="space-y-12">
      <JsonLd data={generateLearnArticleJsonLd()} />
      <JsonLd data={generateBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={generateOrganizationJsonLd()} />

      <div className="border-brutal border-ink bg-paper-white p-6">
        <div className="window-chrome -mx-6 -mt-6 mb-4">
          <div className="window-dot bg-accent-red" />
          <div className="window-dot bg-yellow-400" />
          <div className="window-dot bg-positive" />
          <span className="ml-2 font-mono text-xs text-ink-faint">
            learn_peptides.guide
          </span>
        </div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">
          What Are Peptides?_
        </h1>
        <p className="mt-2 text-ink-soft">
          A no-jargon guide. No PhD required.
        </p>
      </div>

      {/* Section 1: What is a peptide? */}
      <section className="card-brutal space-y-4">
        <h2 className="section-heading">1. What is a Peptide?</h2>
        <p className="text-sm text-ink-soft">
          Think of it this way: if <span className="font-bold">proteins are sentences</span>, then{" "}
          <span className="highlighter font-bold">peptides are words</span>.
        </p>
        <p className="text-sm text-ink-soft">
          Both are made from the same alphabet — <span className="font-bold">amino acids</span>.
          Your body has 20 different amino acids that link together in chains. A short chain
          (under ~50 amino acids) is called a <span className="font-bold">peptide</span>. A long
          chain (50+) is called a protein.
        </p>
        <p className="text-sm text-ink-soft">
          Your body naturally produces thousands of peptides. They act as{" "}
          <span className="font-bold">chemical messengers</span> — tiny signals that tell your
          cells what to do. Insulin (which controls blood sugar) is a peptide. Oxytocin
          (the &quot;bonding hormone&quot;) is a peptide. Endorphins (natural painkillers) are peptides.
        </p>
        <div className="flex justify-center border-brutal border-ink bg-paper p-4">
          <AminoChainDiagram />
        </div>
        <p className="font-mono text-xs text-ink-faint">
          &#8593; Four amino acids linked by peptide bonds = a tetrapeptide. Some peptides
          in this database are as short as 3 amino acids (GHK-Cu), others have 40+ (Semaglutide).
        </p>
      </section>

      {/* Section 2: How do peptides work? */}
      <section className="card-brutal space-y-4">
        <h2 className="section-heading">2. How Do Peptides Work?</h2>
        <p className="text-sm text-ink-soft">
          Peptides work like <span className="font-bold">keys fitting into locks</span>.
          Your cells have receptors (the locks) on their surface. When the right peptide (the key)
          binds to a receptor, it triggers a specific response inside the cell.
        </p>
        <p className="text-sm text-ink-soft">
          This is why peptides are so <span className="font-bold">specific</span> — each one
          only fits certain receptors. BPC-157 interacts with growth factor receptors
          (triggering tissue repair). Semaglutide fits GLP-1 receptors (controlling appetite).
          Ipamorelin binds ghrelin receptors (releasing growth hormone).
        </p>
        <div className="flex justify-center border-brutal border-ink bg-paper p-4">
          <ReceptorBinding />
        </div>
        <p className="font-mono text-xs text-ink-faint">
          &#8593; The peptide&apos;s shape must match the receptor. Wrong shape = no signal.
          This is why different peptides have different effects — they fit different locks.
        </p>
      </section>

      {/* Section 3: Why are people interested? */}
      <section className="card-brutal space-y-4">
        <h2 className="section-heading">3. Why Are People Interested?</h2>
        <p className="text-sm text-ink-soft">
          Peptides sit at the intersection of{" "}
          <span className="font-bold">cutting-edge medicine</span> and{" "}
          <span className="font-bold">biohacking culture</span>. Some are FDA-approved
          medications (semaglutide, tirzepatide). Others are research compounds used off-label
          by people trying to optimise their health.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { area: "Healing & Recovery", examples: "BPC-157, TB-500, GHK-Cu", desc: "Accelerating tissue repair, reducing inflammation, wound healing" },
            { area: "Longevity & Anti-Aging", examples: "Epithalon, MOTS-c, SS-31, NAD+", desc: "Telomere maintenance, mitochondrial function, cellular repair" },
            { area: "Cognition & Mood", examples: "Semax, Selank, DSIP, PE-22-28", desc: "Memory, focus, anxiety, sleep quality, neuroprotection" },
            { area: "Body Composition", examples: "Semaglutide, Tirzepatide, CJC/Ipa", desc: "Fat loss, muscle preservation, metabolic optimization" },
          ].map((item) => (
            <div key={item.area} className="border-brutal border-ink p-3">
              <h4 className="font-display text-sm font-extrabold">{item.area}</h4>
              <p className="mt-1 text-xs text-ink-soft">{item.desc}</p>
              <p className="mt-1 font-mono text-[10px] text-ink-faint">
                e.g. {item.examples}
              </p>
            </div>
          ))}
        </div>
        <div className="disclaimer-box">
          <p className="font-bold">IMPORTANT DISTINCTION:</p>
          <p className="mt-1">
            FDA-approved peptides (like semaglutide) have gone through rigorous clinical
            trials. Most peptides in the biohacking space have NOT. &quot;Research chemical&quot; means
            exactly that — the research is ongoing and incomplete.
          </p>
        </div>
      </section>

      {/* Section 4: How to read peptide research */}
      <section className="card-brutal space-y-4">
        <h2 className="section-heading">
          4. How to Read Peptide Research
        </h2>
        <p className="text-sm text-ink-soft">
          Not all evidence is created equal. When someone says &quot;studies show...&quot;,
          your first question should be:{" "}
          <span className="highlighter font-bold">what kind of studies?</span>
        </p>
        <div className="flex justify-center border-brutal border-ink bg-paper p-4">
          <EvidencePyramid />
        </div>
        <div className="space-y-3 mt-4">
          {[
            { level: "Meta-Analysis", color: "bg-accent-red", desc: "A study of studies. Combines results from multiple trials to find patterns. The gold standard of evidence." },
            { level: "Human Trials (RCTs)", color: "bg-accent-blue", desc: "Randomised controlled trials in actual humans. Double-blind, placebo-controlled trials are the most reliable." },
            { level: "Animal Studies", color: "bg-accent-purple", desc: "Tested in mice, rats, rabbits, etc. Promising but doesn't always translate to humans. Most BPC-157 data is here." },
            { level: "In Vitro (Lab Studies)", color: "bg-ink", desc: "Done in test tubes or cell cultures. Can show a mechanism works in theory, but cells in a dish aren't a human body." },
          ].map((item) => (
            <div key={item.level} className="flex gap-3">
              <span className={`badge-brutal ${item.color} text-white shrink-0`}>
                {item.level}
              </span>
              <p className="text-xs text-ink-soft">{item.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-ink-soft">
          On every peptide page, we show <span className="font-bold">evidence level badges</span> so
          you always know how strong the science actually is. Don&apos;t let anyone sell you
          &quot;in vitro results&quot; as proven medicine.
        </p>
      </section>

      {/* Section 5: Glossary */}
      <section className="card-brutal space-y-4">
        <h2 className="section-heading">5. Glossary</h2>
        <p className="text-sm text-ink-soft">
          Key terms you&apos;ll see across the site. Bookmark this section.
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {glossaryTerms.map((item) => (
            <div key={item.term} id={item.term.toLowerCase().replace(/\s+/g, "-")} className="border-b border-ink-faint/30 pb-2">
              <dt className="font-display text-sm font-extrabold">
                {item.term}
              </dt>
              <dd className="mt-0.5 text-xs text-ink-soft">
                {item.definition}
              </dd>
            </div>
          ))}
        </div>
      </section>

      {/* Disclaimer */}
      <div className="disclaimer-box">
        <p className="font-bold uppercase">
          &#9888; CLASSIFIED — FOR INFORMATIONAL PURPOSES ONLY
        </p>
        <p className="mt-1">
          This guide is educational. It is not medical advice. Always consult a
          healthcare professional before making health decisions.
        </p>
      </div>
    </div>
  );
}
