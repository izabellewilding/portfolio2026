export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
};

export const experience: Experience[] = [
  {
    company: "JVA Brokers Ltd",
    role: "Frontend Engineer & UX/UI Designer",
    period: "Mar 2024 — Present",
    location: "London, UK (remote)",
    highlights: [
      "Designed and built the Qvara marketing site in Next.js — from Figma concepts and Illustrator graphics through to launch, with strong Lighthouse scores for performance, accessibility, and SEO.",
      "Implemented a PDF export feature so traders could download and share complex trading strategies rendered in dynamic tables and graphs.",
      "Led a Support feature end to end: UX, design, Live Chat integration, and Sanity CMS content management.",
      "Established frontend E2E testing with Playwright to keep UI interactions reliable across releases.",
    ],
  },
  {
    company: "xDesign",
    role: "Frontend Developer",
    period: "May 2022 — May 2023",
    location: "Edinburgh, UK",
    highlights: [
      "Delivered a major rebranding project for a US-based client with positive stakeholder feedback.",
      "Mentored junior developers and introduced fortnightly knowledge-sharing sessions across frontend and design teams.",
      "Stepped into an adjacent team under delivery pressure, quickly learning new systems and processes to unblock work.",
    ],
  },
  {
    company: "Ecologi",
    role: "UI Developer",
    period: "Jan 2021 — Dec 2021",
    location: "Bristol, UK",
    highlights: [
      "Progressed from junior to mid-level following a strong performance review.",
      "Covered senior frontend responsibilities during a recruitment gap to maintain product delivery.",
      "Improved cross-team communication between design and development with structured documentation.",
    ],
  },
  {
    company: "Kerve Creative",
    role: "Graduate Frontend Developer",
    period: "Sep 2020 — Jan 2021",
    location: "Bath, UK",
    highlights: [
      "Maintained and extended multi-country React applications for US-market clients.",
      "Built an Alexa Skill for a global recipe box service using the Alexa SDK and AWS Lambda.",
      "Presented a headless WordPress proof of concept with Next.js and GraphQL.",
    ],
  },
];

export const education = {
  institution: "University College London",
  qualification: "BA Linguistics (Neurolinguistics)",
  period: "2015 — 2018",
};
