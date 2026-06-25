export type Project = {
  slug: string;
  title: string;
  year: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
  accent: string;
  image?: string;
};

export const projects: Project[] = [
  {
    slug: "qvara",
    title: "Qvara Marketing Site",
    year: "2024",
    description:
      "Marketing website for JVA Brokers' Options Strategy Management suite. Designed in Figma, built in Next.js, and optimised for performance, accessibility, and SEO.",
    tags: ["Next.js", "Figma", "Sanity CMS", "Lighthouse"],
    live: "https://qvara.app/",
    accent: "#3d8bfd",
  },
  {
    slug: "belle-and-beyond",
    title: "Belle & Beyond",
    year: "2025",
    description:
      "Freelance client site with a headless Sanity CMS, custom content modelling, and integrated contact flows via Resend.",
    tags: ["Next.js", "Sanity CMS", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/izabellewilding/belle-and-beyond",
    accent: "#c4a882",
  },
  {
    slug: "earthquake-dashboard",
    title: "USGS Earthquake Dashboard",
    year: "2024",
    description:
      "Real-time seismic data dashboard pulling from the USGS API, with interactive Chart.js visualisations and cached query layers.",
    tags: ["Next.js", "Chart.js", "React Query", "Axios"],
    github: "https://github.com/izabellewilding/earthquake-dashboard",
    accent: "#5b8def",
    image:
      "https://raw.githubusercontent.com/izabellewilding/earthquake-dashboard/main/public/app-screenshot.png",
  },
  {
    slug: "stripe-ecommerce",
    title: "Stripe E-commerce",
    year: "2023",
    description:
      "Gatsby storefront with Stripe Checkout, product catalogue, and a responsive Material UI shopping experience.",
    tags: ["Gatsby", "Stripe", "React", "Material UI"],
    github: "https://github.com/izabellewilding/gatsby-stripe-ecommerce",
    accent: "#635bff",
  },
  {
    slug: "cat-breed-quiz",
    title: "Cat Breed Quiz",
    year: "2024",
    description:
      "Interactive quiz game powered by a cat breeds API, with score tracking, responsive layouts, and Zustand state management.",
    tags: ["Next.js", "Zustand", "React Query", "Tailwind CSS"],
    github: "https://github.com/izabellewilding/cat-breed-quiz-game",
    accent: "#f28482",
  },
];
