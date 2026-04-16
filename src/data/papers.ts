import { Paper } from "@/lib/types";

export const papers: Paper[] = [
  // BPC-157 papers
  {
    id: "p1",
    peptideId: "1",
    title: "Stable gastric pentadecapeptide BPC 157: Novel therapy in gastrointestinal tract",
    authors: ["Sikiric P", "Seiwerth S", "Rucman R", "Turkovic B"],
    journal: "Current Pharmaceutical Design",
    publishedDate: "2018-06-15",
    doi: "10.2174/1381612824666180713125918",
    pubmedId: "30101704",
    evidenceLevel: "animal-study",
    plainSummary:
      "This comprehensive review examined decades of BPC-157 research on gut healing. The peptide consistently protected against various types of GI damage in animal models — ulcers, inflammatory bowel disease, and fistulas. It works by promoting blood vessel growth and modulating the nitric oxide system.",
    keyFindings: [
      "Protected against gastric ulcers in all tested models",
      "Promoted healing of inflammatory bowel disease lesions",
      "Worked through both local and systemic administration",
      "Modulated nitric oxide system for tissue protection",
    ],
    limitations: [
      "All evidence is from animal models — no controlled human trials",
      "Exact molecular targets still not fully mapped",
      "Optimal dosing for humans remains unclear",
    ],
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/30101704/",
  },
  {
    id: "p2",
    peptideId: "1",
    title: "BPC 157 and its relationship with the nervous system",
    authors: ["Sikiric P", "Rucman R", "Seiwerth S"],
    journal: "Current Neuropharmacology",
    publishedDate: "2022-01-10",
    doi: "10.2174/1570159X19666210101154813",
    evidenceLevel: "animal-study",
    plainSummary:
      "Researchers found that BPC-157 has neuroprotective effects in multiple animal models. It reduced brain damage after traumatic injury, counteracted dopamine system disturbances, and showed potential for treating peripheral nerve injuries. The peptide appears to interact with multiple neurotransmitter systems.",
    keyFindings: [
      "Reduced brain damage in traumatic brain injury models",
      "Counteracted dopamine system dysfunction",
      "Promoted peripheral nerve regeneration",
      "Showed anticonvulsant properties",
    ],
    limitations: [
      "All animal model data — no human neurological trials",
      "Complex mechanism makes it hard to predict human responses",
      "Long-term neurological effects unknown",
    ],
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/33388024/",
  },

  // Semaglutide papers
  {
    id: "p3",
    peptideId: "4",
    title: "Two-Year Effects of Semaglutide in Adults with Overweight or Obesity (STEP 5)",
    authors: ["Garvey WT", "Batterham RL", "Bhatta M", "Buscemi S"],
    journal: "Nature Medicine",
    publishedDate: "2022-10-10",
    doi: "10.1038/s41591-022-02026-4",
    pubmedId: "36216945",
    evidenceLevel: "human-trial",
    plainSummary:
      "This landmark 2-year trial followed 304 adults with obesity taking semaglutide 2.4mg weekly. Participants lost an average of 15.2% of their body weight and maintained most of it over 2 years. This was the longest trial showing sustained weight loss with a GLP-1 drug.",
    keyFindings: [
      "Average weight loss of 15.2% at 104 weeks",
      "Weight loss maintained over the full 2-year period",
      "Improvements in cardiovascular risk factors sustained",
      "77% of participants lost at least 5% body weight",
    ],
    limitations: [
      "High dropout rate (~36%)",
      "GI side effects were common, especially early on",
      "Regain likely if medication is stopped",
      "Cost and access remain barriers for many patients",
    ],
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/36216945/",
  },
  {
    id: "p4",
    peptideId: "4",
    title: "Semaglutide and Cardiovascular Outcomes in Patients with Type 2 Diabetes (SUSTAIN-6)",
    authors: ["Marso SP", "Bain SC", "Consoli A", "Eliaschewitz FG"],
    journal: "New England Journal of Medicine",
    publishedDate: "2016-11-10",
    doi: "10.1056/NEJMoa1607141",
    pubmedId: "27633186",
    evidenceLevel: "human-trial",
    plainSummary:
      "This trial of 3,297 patients showed semaglutide reduced major cardiovascular events by 26% compared to placebo in people with type 2 diabetes at high cardiovascular risk. Stroke risk dropped by 39%. This was a pivotal trial proving GLP-1 drugs don't just lower blood sugar — they protect the heart.",
    keyFindings: [
      "26% reduction in major adverse cardiovascular events",
      "39% reduction in stroke risk",
      "Significant A1C reduction (1.0-1.4%)",
      "Weight loss of 3.6-4.9 kg vs placebo",
    ],
    limitations: [
      "Diabetic retinopathy complications increased in semaglutide group",
      "More GI adverse events vs placebo",
      "Results specific to type 2 diabetes population",
    ],
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/27633186/",
  },

  // Tirzepatide papers
  {
    id: "p5",
    peptideId: "5",
    title: "Tirzepatide versus Semaglutide Once Weekly in Patients with Type 2 Diabetes (SURPASS-2)",
    authors: ["Frias JP", "Davies MJ", "Rosenstock J", "Perez Manghi FC"],
    journal: "New England Journal of Medicine",
    publishedDate: "2021-08-18",
    doi: "10.1056/NEJMoa2107519",
    pubmedId: "34170647",
    evidenceLevel: "human-trial",
    plainSummary:
      "Head-to-head comparison of tirzepatide vs semaglutide in 1,879 diabetic patients. All three tirzepatide doses (5mg, 10mg, 15mg) beat semaglutide 1mg for both blood sugar control and weight loss. The 15mg dose produced 12.4 kg weight loss vs 6.2 kg for semaglutide. This established tirzepatide as potentially superior.",
    keyFindings: [
      "Tirzepatide 15mg: -2.46% A1C vs -1.86% semaglutide",
      "Tirzepatide 15mg: -12.4 kg weight vs -6.2 kg semaglutide",
      "All tirzepatide doses were statistically superior",
      "Similar GI side effect profiles between drugs",
    ],
    limitations: [
      "Open-label study design (no blinding)",
      "Semaglutide dose was 1mg, not the higher 2.4mg weight-loss dose",
      "40-week duration may not reflect long-term differences",
    ],
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/34170647/",
  },

  // Ipamorelin papers
  {
    id: "p6",
    peptideId: "7",
    title: "Ipamorelin, a new growth-hormone-releasing peptide, induces growth hormone release with selectivity",
    authors: ["Raun K", "Hansen BS", "Johansen NL", "Thogersen H"],
    journal: "European Journal of Endocrinology",
    publishedDate: "1998-11-01",
    doi: "10.1530/eje.0.1390552",
    pubmedId: "9849822",
    evidenceLevel: "human-trial",
    plainSummary:
      "This foundational study showed Ipamorelin stimulates growth hormone release without significantly affecting cortisol, prolactin, or other pituitary hormones. Unlike GHRP-6 and GHRP-2, Ipamorelin is 'clean' — it selectively triggers GH without the hormonal side effects. This is why it became the preferred GHRP for many users.",
    keyFindings: [
      "Potent and dose-dependent GH release in humans",
      "No significant effect on cortisol levels",
      "No significant effect on prolactin levels",
      "Selectivity superior to GHRP-6 and GHRP-2",
    ],
    limitations: [
      "Single-dose study — no long-term safety data",
      "Small study population",
      "Limited pharmacokinetic data in this trial",
    ],
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/9849822/",
  },

  // TB-500 papers
  {
    id: "p7",
    peptideId: "2",
    title: "Thymosin β4 promotes dermal healing",
    authors: ["Malinda KM", "Sidhu GS", "Mani H", "Banaudha K"],
    journal: "Journal of Investigative Dermatology",
    publishedDate: "1999-09-01",
    doi: "10.1046/j.1523-1747.1999.00708.x",
    pubmedId: "10469339",
    evidenceLevel: "animal-study",
    plainSummary:
      "This study demonstrated that Thymosin Beta-4 (the natural version of TB-500) dramatically accelerated wound healing in rats. Wounds treated with Tβ4 closed faster, showed increased angiogenesis, and had more organised collagen deposition. The peptide promoted cell migration — the key mechanism behind its healing effects.",
    keyFindings: [
      "Accelerated wound closure by 42% vs controls",
      "Increased angiogenesis (new blood vessel formation) at wound site",
      "Enhanced keratinocyte migration",
      "Promoted organized collagen deposition",
    ],
    limitations: [
      "Rat model — dermal wound healing may differ in humans",
      "Topical application only — systemic effects not tested",
      "Short study duration",
    ],
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/10469339/",
  },
  {
    id: "p8",
    peptideId: "2",
    title: "Thymosin β4 activates integrin-linked kinase and promotes cardiac cell migration, survival and cardiac repair",
    authors: ["Bock-Marquette I", "Saxena A", "White MD", "DiMaio JM", "Srivastava D"],
    journal: "Nature",
    publishedDate: "2004-11-25",
    doi: "10.1038/nature03000",
    pubmedId: "15558062",
    evidenceLevel: "animal-study",
    plainSummary:
      "Published in Nature, this landmark study showed Thymosin Beta-4 could promote cardiac repair after heart attack in mice. The peptide activated a survival pathway (ILK/Akt) that protected heart cells from dying. It also promoted new blood vessel growth in damaged heart tissue. This sparked major interest in TB-500 for cardiac applications.",
    keyFindings: [
      "Reduced cardiac cell death after heart attack by 50%",
      "Activated ILK/Akt cell survival pathway",
      "Promoted new blood vessel growth in damaged heart tissue",
      "Improved cardiac function after myocardial infarction",
    ],
    limitations: [
      "Mouse model — cardiac physiology differs from humans",
      "Acute treatment protocol — long-term effects unknown",
      "Human cardiac trials never completed",
    ],
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/15558062/",
  },
];

export function getPapersByPeptideId(peptideId: string): Paper[] {
  return papers.filter((p) => p.peptideId === peptideId);
}
