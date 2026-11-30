export type Link = { label: string; href: string };
export type Screenshot = { src: string; alt: string; width: number; height: number };

/**
 * One entry per case study. Optional sections are left out of the page until you
 * fill them in. `toAdd` lists what is still missing; it shows in `npm run dev`
 * only and never on the live site.
 */
export type Project = {
  slug: string;
  name: string;
  kind: string;
  /** Show on the home page. */
  featured: boolean;
  summary: string;
  role: string;
  result?: string;
  overview: string[];
  problem?: string[];
  solution?: string[];
  contribution: string[];
  architecture?: { steps: { name: string; detail: string }[]; note?: string };
  technology: { name: string; why?: string }[];
  decisions?: string[];
  outcome?: string[];
  links: Link[];
  screenshots: Screenshot[];
  toAdd: string[];
};

export const projects: Project[] = [
  {
    slug: "rtsa-ai-for-public-good",
    name: "RTSA AI for Public Good",
    kind: "Team project, UNDP AI for Good Challenge",
    featured: true,
    summary:
      "A Team Tesseract project covering data workflows, system architecture, security and decision support.",
    role: "Technical leadership",
    result: "Team Tesseract won the UNDP AI for Good Challenge",
    overview: [
      "A Team Tesseract project for the UNDP AI for Good Challenge. The work covered data workflows, system architecture, security and decision support.",
    ],
    contribution: ["I provided technical leadership on the project."],
    technology: [],
    outcome: ["Team Tesseract won the UNDP AI for Good Challenge. The award belongs to the team."],
    links: [],
    screenshots: [],
    toAdd: [
      "Confirm you have permission to publish this case study",
      "The problem and who it affects, in public-safe terms",
      "What the system does",
      "Exactly what you did, separate from the team's work",
      "Technologies, architecture diagram and engineering decisions",
      "Award date, approved screenshots, demo or repository link",
    ],
  },
  {
    slug: "mvula",
    name: "Mvula",
    kind: "Team project, GreenCode / Garage48",
    featured: true,
    summary:
      "A GreenCode / Garage48 project where I led the technical work, including the backend and a WhatsApp integration.",
    role: "Technical Lead",
    overview: ["Mvula is a team project built through GreenCode / Garage48."],
    contribution: [
      "I was the Technical Lead. My areas were the backend, system architecture, database design and WhatsApp integration.",
    ],
    technology: [{ name: "WhatsApp integration" }],
    links: [],
    screenshots: [],
    toAdd: [
      "The problem Mvula addresses and who uses it",
      "The user journey and what the WhatsApp integration does",
      "Backend language, framework and database",
      "Architecture diagram, engineering decisions and current status",
      "Screenshots, repository link and live demo if it is still running",
    ],
  },
  {
    slug: "studyplannerapp",
    name: "StudyPlannerApp",
    kind: "Full-stack academic project",
    featured: true,
    summary:
      "A study planning web app with a Django REST API, a PostgreSQL database, matching logic and a React frontend.",
    role: "Backend architecture, APIs, database, matching logic and React integration",
    result: "Grade A",
    overview: [
      "A full-stack study planning web application, with a Django REST API behind a React frontend.",
    ],
    contribution: [
      "My work covered the backend architecture, the APIs, PostgreSQL, the matching logic and the React integration.",
    ],
    architecture: {
      steps: [
        { name: "React frontend", detail: "Built and served in development with Vite" },
        { name: "Django REST API", detail: "Application and matching logic" },
        { name: "PostgreSQL", detail: "Persistent data" },
      ],
    },
    technology: [
      { name: "Django REST Framework" },
      { name: "PostgreSQL" },
      { name: "React" },
      { name: "Vite" },
    ],
    outcome: ["The project received a Grade A."],
    links: [],
    screenshots: [],
    toAdd: [
      "The problem, the users and a feature list",
      "Whether this was individual or team work",
      "How the matching logic works, and why you chose each technology",
      "Tests, limitations, screenshots and repository link",
    ],
  },
  {
    slug: "agripal",
    name: "AgriPal",
    kind: "Concept",
    featured: false,
    summary:
      "An agricultural decision-support concept built around crop recommendations, using Django.",
    role: "Project work",
    result: "Environmental data and machine learning are planned, not yet claimed as working",
    overview: [
      "AgriPal is a Django-based concept for agricultural decision support, centred on crop recommendations.",
    ],
    contribution: [],
    technology: [{ name: "Django" }],
    outcome: ["Planned: use of environmental data and machine learning to inform recommendations."],
    links: [],
    screenshots: [],
    toAdd: [
      "Your role",
      "Which features work today and which are planned",
      "Data sources and model explanation",
      "Screenshots and repository link",
    ],
  },
  {
    slug: "luanshya-council-data",
    name: "Luanshya Municipal Council data project",
    kind: "Team project, Data Mining and Warehousing (CSC4792)",
    featured: false,
    summary:
      "Collecting, cleaning and preparing public-sector data about Luanshya Municipal Council for analysis.",
    role: "Team member",
    overview: [
      "A University of Zambia course project on data mining, scraping, cleaning, analysis and preparation of public-sector datasets for Luanshya Municipal Council.",
    ],
    contribution: [],
    architecture: {
      steps: [
        { name: "Crawl", detail: "Find pages and documents on the council website" },
        { name: "Download", detail: "Collect published PDF files" },
        { name: "Extract", detail: "Pull out text and tables" },
        { name: "Clean", detail: "Prepare datasets for analysis" },
      ],
      note: "This describes the team's pipeline.",
    },
    technology: [
      { name: "Web scraping" },
      { name: "PDF text and table extraction" },
      { name: "Jupyter Notebook" },
    ],
    outcome: [
      "The team's crawling, PDF download and text and table extraction pipeline was working in September 2026.",
    ],
    links: [],
    screenshots: [],
    toAdd: [
      "Your individual contribution",
      "Confirm teammates agree to publication",
      "Sample visualisations, notebook excerpts and public dataset or repository links",
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
