export interface Project {
  id: number;
  title: string;
  slug: string;
  repoName?: string;
  /** Short pitch: what the project is and what it does. */
  description: string;
  /** Primary link: the live demo, or the repository when there is no live demo. */
  url: string;
  github?: string;
  image: string;
  /** Alt text describing what the card image actually shows. */
  imageAlt: string;
  categories: string[];
  tags: string[];
  featured?: boolean;
  /**
   * True when the project lives outside this account (for example a team
   * repository owned by a teammate). Those cards link straight out, because
   * there is no repository in this account for the detail page to read.
   */
  externalOnly?: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "MediMind",
    slug: "medimind",
    description:
      "Team-built healthcare platform: OCR reads medication details, then smart reminders, missed-dose alerts and caregiver notifications keep patients on track.",
    url: "https://github.com/Abdelrahman-Mahmoud-Elsaeed/MediMind",
    github: "https://github.com/Abdelrahman-Mahmoud-Elsaeed/MediMind",
    image: "/images/project-medimind.webp",
    imageAlt:
      "MediMind app screens: the patient home dashboard and the daily medication schedule",
    categories: ["Full Stack", "Web App"],
    tags: ["Next.js", "Node.js", "MongoDB", "Redis", "OCR"],
    featured: true,
    externalOnly: true,
  },
  {
    id: 2,
    title: "NeGo",
    slug: "nego",
    repoName: "NeGo_App",
    description:
      "Live social platform with a feed, stories, friendships, groups, events and a marketplace. Next.js on Vercel, an Express API on Render and MongoDB Atlas behind JWT authentication.",
    url: "https://ne-go-app.vercel.app",
    github: "https://github.com/mostafanagedy/NeGo_App",
    image: "/images/project-nego.webp",
    imageAlt:
      "The live NeGo feed signed in as a demo user: story row, post composer and seeded posts with the friends and trending panels",
    categories: ["Full Stack", "Social"],
    tags: ["Next.js", "Node.js", "Express", "MongoDB", "JWT"],
    featured: true,
    externalOnly: true,
  },
  {
    id: 3,
    title: "Amazon E-commerce",
    slug: "amazon-ecommerce",
    repoName: "AmazonEcommerce-main",
    description:
      "Amazon-style storefront: product catalogue with search and category filters, a persistent cart and a multi-step validated checkout, fed by a live product API.",
    url: "https://amazon-ecommerce-main.vercel.app",
    github: "https://github.com/mostafanagedy/AmazonEcommerce-main",
    image: "/images/project-amazon.webp",
    imageAlt:
      "The Amazon E-commerce storefront: product grid with search, cart and Prime badges",
    categories: ["Full Stack", "E-commerce"],
    tags: ["React", "Vite", "Tailwind CSS", "REST API"],
    featured: true,
  },
  {
    id: 5,
    title: "E-commerce Store",
    slug: "e-commerce-store",
    repoName: "E-COMMERCE-f",
    description:
      "Storefront with item filtering, a state-managed shopping bag and a streamlined checkout flow, built as a focused front-end exercise.",
    url: "https://e-commerce-f-red.vercel.app",
    github: "https://github.com/mostafanagedy/E-COMMERCE-f",
    image: "/images/project-store.webp",
    imageAlt:
      "The E-commerce Store home page: hero with a featured chair and the featured products row",
    categories: ["Frontend", "E-commerce"],
    tags: ["React", "Redux", "Stripe", "REST API"],
    featured: true,
  },
  {
    id: 5,
    title: "Portfolio Website",
    slug: "portfolio-website",
    repoName: "portfolio-v2",
    description:
      "This site: Next.js 15 and TypeScript with its own API routes, live GitHub sync, a certificate library and a visitor dashboard.",
    url: "https://mostafanagedy.vercel.app",
    github: "https://github.com/mostafanagedy/portfolio-v2",
    image: "/images/project-portfolio.webp",
    imageAlt:
      "This portfolio site home page: hero, profile card and the sidebar links",
    categories: ["Frontend", "Web App"],
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    featured: true,
  },
  {
    id: 6,
    title: "Asas",
    slug: "asas",
    repoName: "Asas",
    description:
      "Arabic-first RTL storefront for an interior design studio: hero slider, product grid and cart UI. A front-end build with placeholder copy, no backend behind the cart.",
    url: "https://mostafanagedy.github.io/Asas/",
    github: "https://github.com/mostafanagedy/Asas",
    image: "/images/project-asas.webp",
    imageAlt:
      "The Asas storefront home page: Arabic right-to-left layout with a hero chair image and navigation",
    categories: ["Frontend"],
    tags: ["HTML", "CSS", "JavaScript", "RTL"],
    featured: true,
  },
  {
    id: 7,
    title: "Restaurantly",
    slug: "restaurantly",
    repoName: "restaurantly",
    description:
      "Restaurant landing page on the Restaurantly template: hero, menu, chefs, gallery and a booking call to action, with an English/Arabic toggle. Template-based, not client work.",
    url: "https://mostafanagedy.github.io/restaurantly/",
    github: "https://github.com/mostafanagedy/restaurantly",
    image: "/images/project-restaurantly.webp",
    imageAlt:
      "The Restaurantly home page: full-width photo of a plated dish with the Welcome to Restaurantly hero text and booking buttons",
    categories: ["Frontend"],
    tags: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    featured: true,
  },
];
