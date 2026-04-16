import { Experience } from "@/lib/types";

export const experiences: Experience[] = [
  // BPC-157 experiences
  {
    id: "e1",
    peptideId: "1",
    source: "reddit",
    sourceUrl: "https://reddit.com/r/Peptides/example1",
    sourceUser: "tendon_recovery_guy",
    trustTier: "trusted",
    content:
      "6 weeks into BPC-157 for a partial rotator cuff tear. 250mcg subQ twice daily near the injury site. Weeks 1-2 saw nothing. Week 3 pain started decreasing noticeably. By week 5 I had about 80% range of motion back. My PT was surprised at the speed of recovery. MRI showed improved tissue integrity. This is my second time using it — first was for a torn Achilles 2 years ago with similar results. I'm convinced this peptide accelerates soft tissue healing.",
    dosageMentioned: "250mcg 2x daily",
    durationMentioned: "6 weeks",
    sentiment: "positive",
    engagementScore: 342,
    postedAt: "2026-04-01T14:30:00Z",
  },
  {
    id: "e2",
    peptideId: "1",
    source: "reddit",
    sourceUrl: "https://reddit.com/r/Peptides/example2",
    sourceUser: "gut_health_warrior",
    trustTier: "community",
    content:
      "Tried BPC-157 orally for IBS-D symptoms. 500mcg on empty stomach each morning. After about 2 weeks my bloating reduced significantly and bowel movements became more regular. Not a miracle cure but definitely noticeable improvement. Still dealing with some symptoms but quality of life is better.",
    dosageMentioned: "500mcg oral daily",
    durationMentioned: "2 weeks",
    sentiment: "positive",
    engagementScore: 128,
    postedAt: "2026-03-28T09:15:00Z",
  },
  {
    id: "e3",
    peptideId: "1",
    source: "twitter",
    sourceUrl: "https://x.com/example/status/1",
    sourceUser: "DrPeptideResearch",
    trustTier: "expert",
    content:
      "Common misconception: BPC-157 is NOT systemically regenerative from a single injection site. The peptide works best when injected proximal to the injury. Systemic effects exist but are weaker. Also, oral BPC works primarily on GI tract — it doesn't survive first-pass metabolism for systemic tissue repair.",
    sentiment: "neutral",
    engagementScore: 2400,
    postedAt: "2026-04-03T18:00:00Z",
  },
  {
    id: "e4",
    peptideId: "1",
    source: "reddit",
    sourceUrl: "https://reddit.com/r/Peptides/example3",
    sourceUser: "skeptical_biohacker",
    trustTier: "community",
    content:
      "Ran BPC-157 for 4 weeks for knee pain. 250mcg daily SubQ. Honestly didn't notice much difference. Maybe slightly less stiffness in the morning but nothing dramatic. Could be placebo. I think the hype around this peptide is overblown for joint issues specifically — seems better suited for soft tissue injuries based on what I've read.",
    dosageMentioned: "250mcg daily",
    durationMentioned: "4 weeks",
    sentiment: "negative",
    engagementScore: 67,
    postedAt: "2026-03-20T11:45:00Z",
  },

  // Semaglutide experiences
  {
    id: "e5",
    peptideId: "4",
    source: "reddit",
    sourceUrl: "https://reddit.com/r/Ozempic/example1",
    sourceUser: "transformation_2026",
    trustTier: "community",
    content:
      "7 months on Ozempic, started at 0.25mg and now on 1mg weekly. Down 65 lbs. The appetite suppression is real — I went from constantly thinking about food to sometimes forgetting to eat. The nausea in the first month was rough but subsided. My A1C went from 6.8 to 5.4. Biggest lifestyle change I've ever made. Only downside is I lost muscle mass too, so I've started resistance training.",
    dosageMentioned: "0.25mg → 1mg weekly",
    durationMentioned: "7 months",
    sentiment: "positive",
    engagementScore: 1247,
    postedAt: "2026-04-02T16:20:00Z",
  },
  {
    id: "e6",
    peptideId: "4",
    source: "twitter",
    sourceUrl: "https://x.com/example/status/2",
    sourceUser: "EndocrineDoc_NYC",
    trustTier: "expert",
    content:
      "Important semaglutide update: We're seeing muscle mass loss of 25-40% of total weight lost in patients not doing resistance training. This is NOT a magic pill. Patients MUST combine GLP-1 therapy with protein intake (1g/lb lean mass) and strength training 3x/week minimum. The drug reduces appetite — it's your job to make those reduced calories count.",
    sentiment: "neutral",
    engagementScore: 8900,
    postedAt: "2026-04-04T12:00:00Z",
  },
  {
    id: "e7",
    peptideId: "4",
    source: "reddit",
    sourceUrl: "https://reddit.com/r/Ozempic/example2",
    sourceUser: "gi_side_effects",
    trustTier: "community",
    content:
      "Had to stop Ozempic after 3 months. The GI side effects never went away for me. Constant nausea, sulfur burps, and one episode of pancreatitis-like pain that sent me to the ER (turned out to be severe gastroparesis). Lost 30 lbs but at what cost? My gastro said some people just can't tolerate GLP-1s. Trying lifestyle changes instead now.",
    dosageMentioned: "0.5mg weekly",
    durationMentioned: "3 months",
    sentiment: "negative",
    engagementScore: 543,
    postedAt: "2026-03-25T08:30:00Z",
  },

  // Tirzepatide experiences
  {
    id: "e8",
    peptideId: "5",
    source: "reddit",
    sourceUrl: "https://reddit.com/r/Mounjaro/example1",
    sourceUser: "switched_from_ozempic",
    trustTier: "trusted",
    content:
      "Switched from Ozempic to Mounjaro 4 months ago. The difference is night and day. On Ozempic I plateaued at 40 lbs lost. On Mounjaro 10mg I've lost an additional 25 lbs. The appetite suppression feels more natural — less nausea, more of a genuine \"I'm satisfied\" feeling. My endocrinologist says the dual GIP/GLP-1 mechanism hits different metabolic pathways. Blood work is stellar.",
    dosageMentioned: "10mg weekly",
    durationMentioned: "4 months",
    sentiment: "positive",
    engagementScore: 876,
    postedAt: "2026-04-01T10:00:00Z",
  },
  {
    id: "e9",
    peptideId: "5",
    source: "twitter",
    sourceUrl: "https://x.com/example/status/3",
    sourceUser: "ObesityMedDoc",
    trustTier: "expert",
    content:
      "SURMOUNT-5 data: Tirzepatide 15mg showed 20.2% weight loss vs semaglutide 2.4mg at 16.1% at 72 weeks. Statistically superior. But real talk — both drugs are remarkable. The best GLP-1 agonist is the one your patient can access and tolerate. Stop the Ozempic vs Mounjaro wars.",
    sentiment: "positive",
    engagementScore: 12400,
    postedAt: "2026-03-30T14:15:00Z",
  },

  // Ipamorelin experiences
  {
    id: "e10",
    peptideId: "7",
    source: "reddit",
    sourceUrl: "https://reddit.com/r/Peptides/example4",
    sourceUser: "gh_optimizer",
    trustTier: "trusted",
    content:
      "Running CJC-1295/Ipamorelin stack for 3 months. 100mcg Ipa + 100mcg CJC-1295 no DAC, 3x daily (morning, post-workout, before bed). Sleep quality improved dramatically by week 2 — deeper sleep, more vivid dreams. Body composition changes became visible around week 6. Lost about 4% body fat while maintaining muscle. Recovery between workouts is noticeably faster. Bloodwork showed IGF-1 went from 180 to 310 ng/mL.",
    dosageMentioned: "100mcg 3x daily with CJC-1295",
    durationMentioned: "3 months",
    sentiment: "positive",
    engagementScore: 456,
    postedAt: "2026-03-29T20:00:00Z",
  },
  {
    id: "e11",
    peptideId: "7",
    source: "reddit",
    sourceUrl: "https://reddit.com/r/Peptides/example5",
    sourceUser: "sleep_first",
    trustTier: "community",
    content:
      "Using Ipamorelin primarily for sleep. 200mcg before bed subcutaneous. Within the first week I noticed significantly deeper sleep — my Oura ring confirmed increased deep sleep from 45min to 1hr 20min average. The anti-aging and body comp stuff is a bonus. This is the peptide I recommend to anyone starting out — minimal side effects compared to GHRP-6.",
    dosageMentioned: "200mcg before bed",
    durationMentioned: "3 weeks",
    sentiment: "positive",
    engagementScore: 234,
    postedAt: "2026-03-22T22:30:00Z",
  },

  // TB-500 experiences
  {
    id: "e12",
    peptideId: "2",
    source: "reddit",
    sourceUrl: "https://reddit.com/r/Peptides/example6",
    sourceUser: "marathon_runner_heal",
    trustTier: "trusted",
    content:
      "TB-500 for a hamstring strain that wouldn't heal. 2.5mg 2x weekly for 6 weeks. Combined with BPC-157 250mcg daily near the injury. The combination was more effective than either alone IMO. Hamstring felt 90% by week 4. Back to running by week 5, racing by week 7. My sports med doc was familiar with TB-500 from equine use and was cautiously supportive.",
    dosageMentioned: "2.5mg 2x weekly + BPC-157 250mcg daily",
    durationMentioned: "6 weeks",
    sentiment: "positive",
    engagementScore: 567,
    postedAt: "2026-03-27T15:00:00Z",
  },
  {
    id: "e13",
    peptideId: "2",
    source: "twitter",
    sourceUrl: "https://x.com/example/status/4",
    sourceUser: "VetMedPeptides",
    trustTier: "expert",
    content:
      "In equine medicine, TB-500 (Thymosin Beta-4) has decades of use for tendon injuries. The human biohacking community discovered it through horse racing. It's important to note: veterinary dosing protocols don't translate directly to humans. The pharmacokinetics are different. Work with a knowledgeable practitioner.",
    sentiment: "neutral",
    engagementScore: 3200,
    postedAt: "2026-04-02T09:00:00Z",
  },
];

export function getExperiencesByPeptideId(peptideId: string): Experience[] {
  return experiences.filter((e) => e.peptideId === peptideId);
}
