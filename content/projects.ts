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
    slug: "rtsa-01",
    name: "RTSA-01 road-safety decision support",
    kind: "Team project, UNDP AI for Good Challenge, 2026",
    featured: true,
    summary:
      "A road-safety decision-support system for the Road Transport and Safety Agency, built by a team of five.",
    role: "Technical Lead and Platform Engineer",
    result: "Team Tesseract won the UNDP AI for Good Challenge",
    overview: [
      "RTSA-01 is a road-safety decision-support system for the Road Transport and Safety Agency (RTSA), developed by Team Tesseract in collaboration with the University of Zambia AI UniPod.",
    ],
    contribution: [
      "I led technical governance, staging-branch workflows and repository management for the five-person team.",
      "I built a reproducible deployment environment using a pinned dependency lockfile, a three-stage Docker build and Dokploy deployment.",
      "I designed how personal identifiers are handled: keyed HMAC-SHA256 pseudonymisation, two-person re-identification controls and hash-chained audit logs.",
      "I prepared independent-verification procedures and technical handover materials for RTSA ICT, including deployment guidance, runbooks, backup and failover, and data-protection mapping.",
    ],
    technology: [
      { name: "Docker" },
      { name: "Dokploy" },
      { name: "HMAC-SHA256 pseudonymisation" },
      { name: "Hash-chained audit logs" },
    ],
    decisions: [
      "Personal identifiers are pseudonymised, and re-identification needs two people to approve it.",
      "Audit logs are hash-chained, so tampering with earlier entries can be detected.",
      "A pinned lockfile and three-stage Docker build make deployments reproducible.",
    ],
    outcome: ["Team Tesseract won the UNDP AI for Good Challenge. The award belongs to the team."],
    links: [],
    screenshots: [],
    toAdd: [
      "Confirm you have permission to publish this case study, and that nothing here is confidential",
      "The problem RTSA faces and what the system does, in public-safe terms",
      "An architecture diagram that is safe to publish",
      "Award date and organiser, and any public link, demo or repository",
    ],
  },
  {
    slug: "mvula",
    name: "Mvula",
    kind: "Team project, GreenCode Hackathon (Garage48), 2026",
    featured: true,
    summary:
      "A water-smart advisory platform that helps Zambian smallholder maize farmers respond to rainfall variability and crop-stage risks.",
    role: "Technical Lead",
    overview: [
      "Mvula is a water-smart agricultural advisory platform for Zambian smallholder maize farmers. It was built at the GreenCode Hackathon run by Garage48.",
    ],
    problem: [
      "Smallholder maize farmers have to respond to rainfall variability and to risks that depend on the crop's growth stage.",
    ],
    solution: [
      "The platform detects weather hazards from Open-Meteo data and runs crop-stage-based warning workflows. An adviser approves each warning before it is sent. Farmers are reached through WhatsApp, and the design also supports SMS and USSD.",
    ],
    contribution: [
      "I led technical direction across backend development, system architecture and database design.",
      "I led the WhatsApp integration and the farmer-engagement workflows.",
      "I worked on weather-driven hazard detection and the crop-stage warning workflows.",
      "I supported responsible design through farmer consent, audit trails and company-level data isolation.",
    ],
    technology: [
      { name: "WhatsApp integration" },
      { name: "Open-Meteo weather data" },
      { name: "SMS and USSD channel design" },
    ],
    decisions: [
      "An adviser approves warnings before they reach farmers.",
      "Farmer consent and audit trails are built in, and each company's data is kept separate.",
    ],
    links: [],
    screenshots: [],
    toAdd: [
      "Backend language, framework and database",
      "Which channels work today: WhatsApp only, or SMS and USSD as well",
      "Architecture diagram and the hardest decision you made",
      "Current status, screenshots, repository link and live demo if it is still running",
    ],
  },
  {
    slug: "studyplannerapp",
    name: "StudyPlannerApp",
    kind: "Academic project, 2026",
    featured: true,
    summary:
      "A learning management system whose peer-matching engine pairs students with complementary academic strengths and weaknesses.",
    role: "Backend architecture, infrastructure and the peer-matching engine",
    result: "Grade A",
    overview: [
      "StudyPlannerApp is an AI-powered learning management system with a Django REST API behind a React frontend.",
    ],
    contribution: [
      "I engineered the core backend architecture and infrastructure, including the PostgreSQL configuration, the relational models and the REST APIs.",
      "I developed a cosine-similarity peer-matching engine that pairs students based on complementary academic strengths and weaknesses.",
      "I contributed the React application setup and the API integration.",
    ],
    architecture: {
      steps: [
        { name: "React frontend", detail: "Built and served in development with Vite" },
        { name: "Django REST API", detail: "Application logic and the peer-matching engine" },
        { name: "PostgreSQL", detail: "Relational models and persistent data" },
      ],
    },
    technology: [
      { name: "Django REST Framework" },
      { name: "PostgreSQL" },
      { name: "React" },
      { name: "Vite" },
      { name: "Cosine similarity" },
    ],
    outcome: ["The project received a Grade A."],
    links: [],
    screenshots: [],
    toAdd: [
      "The users and a feature list",
      "Whether it was individual or team work",
      "Tests, limitations, screenshots and repository link",
    ],
  },
  {
    slug: "agripal",
    name: "AgriPal",
    kind: "Personal project",
    featured: false,
    summary:
      "A crop-recommendation application that uses machine-learning models, soil information and location-related data.",
    role: "Designed the application",
    overview: ["AgriPal is an AI-assisted precision-farming tool that helps with crop selection."],
    contribution: [
      "I designed a crop-recommendation application using machine-learning models, soil information and location-related data.",
    ],
    technology: [{ name: "Machine learning" }, { name: "Django" }],
    links: [],
    screenshots: [],
    toAdd: [
      "Which features work today and which are planned",
      "Data sources, how the model was trained and how well it performs",
      "Screenshots and repository link",
    ],
  },
  {
    slug: "luanshya-council-data",
    name: "Luanshya Municipal Council data project",
    kind: "Team project, CSC4792 Group 9, 2026",
    featured: false,
    summary:
      "A data-scraping and cleaning pipeline for council budgets, Constituency Development Fund allocations and revenue data.",
    role: "Contributor to the scraping and cleaning pipeline",
    overview: [
      "A University of Zambia data mining and warehousing project that collected and prepared public-sector data from Luanshya Municipal Council.",
    ],
    contribution: [
      "I contributed to the data-scraping and cleaning pipeline covering council budgets, Constituency Development Fund (CDF) allocations and revenue data.",
    ],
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
      { name: "Pandas" },
    ],
    outcome: [
      "The team produced a Kaggle dataset, a documented notebook and a Data in Brief paper.",
    ],
    links: [],
    screenshots: [],
    toAdd: [
      "Kaggle dataset and notebook links, once public",
      "Confirm teammates agree to publication",
      "Sample visualisations",
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
