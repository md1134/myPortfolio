export type Link = { label: string; href: string };
export type Screenshot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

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
      "A rain and dry-spell advisory platform for Zambian smallholder maize farmers. Companies pay, and farmers get free alerts by WhatsApp, SMS or USSD.",
    role: "Technical Lead",
    result: "Working prototype. Thresholds and seed data are illustrative.",
    overview: [
      "Mvula gives Zambia's smallholder maize growers rain and dry-spell advice. It is run by the grain and outgrower companies that finance and buy from them. The company pays, and the farmer receives free alerts under the name of an adviser they already know.",
      "It was built at the GreenCode Hackathon run by Garage48.",
    ],
    problem: [
      "In the 2023/24 season a dry spell hit just as maize began to tassel. The government declared a national disaster in 84 of 116 districts, and about 1 million of 2.2 million hectares of maize were destroyed, according to the UN Zambia Drought Response Appeal (May 2024).",
      "Mvula aims to deliver the next dry spell as a warning with one clear action, not as a surprise at harvest.",
    ],
    solution: [
      "A hazard engine checks Open-Meteo weather data each morning, 14 days back and 5 days ahead. It looks for false starts to the rains, dry spells, heat and waterlogging at each maize growth stage. Each warning comes with an evidence card and is approved by a field adviser before it reaches farmers.",
      "Farmers join by texting a code, scanning a QR code, or being registered by an adviser. They get alerts and a short menu on WhatsApp, SMS or USSD. A dashboard gives advisers a daily queue of warnings, help requests and silent farmers, and gives company admins forecasts by ward and results. Depot clerks log deliveries so advice can be linked to what was harvested.",
    ],
    contribution: [
      "I led technical direction across backend development, system architecture and database design.",
      "I led the WhatsApp integration and the farmer-engagement workflows.",
      "I worked on weather-driven hazard detection and the crop-stage warning workflows.",
      "I supported responsible design through farmer consent, audit trails and company-level data isolation.",
    ],
    architecture: {
      steps: [
        {
          name: "Channels",
          detail: "WhatsApp Cloud API, SMS and USSD through Africa's Talking, and web demo phones",
        },
        { name: "Bot engine", detail: "One conversation engine shared by every channel" },
        {
          name: "Postgres database",
          detail: "Every record is scoped to a company, so data is never shared between companies",
        },
        {
          name: "Hazard engine and scheduled jobs",
          detail: "A daily weather check and weekly farmer check-ins",
        },
        {
          name: "Dashboard",
          detail:
            "For advisers, company admins and depot clerks, plus an MCP connector for AI assistants",
        },
      ],
    },
    technology: [
      {
        name: "Next.js and TypeScript",
        why: "One codebase for the dashboard, the API routes and the channel webhooks.",
      },
      { name: "Prisma and PostgreSQL", why: "A relational model scoped by company." },
      { name: "WhatsApp Cloud API", why: "Farmers already use WhatsApp." },
      { name: "SMS and USSD", why: "Reaches farmers with basic phones." },
      { name: "Open-Meteo", why: "Weather data for the hazard engine." },
      { name: "MCP server", why: "Lets an AI assistant read queues and approve warnings." },
    ],
    decisions: [
      "Decision support, not instruction: a person approves every warning, and approvals made through MCP are recorded as such.",
      "Hazard thresholds are versioned in code so they can be reviewed and changed each season.",
      "Fall armyworm questions go to an adviser, and the system never gives automatic chemical advice.",
      "Farmers opt in explicitly, can leave by sending STOP, and each message records its source, threshold version, approver and time.",
    ],
    outcome: [
      "A working prototype with a live demo. The hazard thresholds, company, persona and seed data are illustrative until they are calibrated with an agronomist, Zambia Meteorological Department data and pilot interviews.",
    ],
    links: [
      { label: "Source code on GitHub", href: "https://github.com/md1134/Mvula" },
      { label: "Live demo", href: "https://mvula.vercel.app" },
    ],
    screenshots: [
      {
        src: "/screenshots/mvula-landing.jpg",
        alt: "Mvula home page. A headline reads: Rain decides the harvest. Behind it is video of a maize field.",
        caption: "The public home page opens with the 2024 dry spell and what Mvula sends farmers.",
        width: 1600,
        height: 802,
      },
      {
        src: "/screenshots/mvula-audiences.jpg",
        alt: "Mvula page headed Three people. One harvest. Three cards cover farmers, extension advisers and grain companies.",
        caption:
          "Who it helps: farmers, extension advisers and the grain companies that pay for it.",
        width: 1600,
        height: 518,
      },
      {
        src: "/screenshots/mvula-season.jpg",
        alt: "A timeline of one farming season, from joining by text message to a false start, the real planting rains and a dry-spell warning approved by an adviser.",
        caption:
          "A season in messages: joining, a false start, the real planting rains and a dry-spell warning approved by the adviser. Photos on the site are from Wikimedia Commons contributors (CC BY / CC BY-SA).",
        width: 1600,
        height: 801,
      },
    ],
    toAdd: [
      "Check that the repository is public and that the live demo still works",
      "Say which parts you built yourself, since this was a team project",
      "Screenshots of the adviser dashboard and the chat demo",
      "Whether SMS and USSD are live or only designed, and whether any real farmers used it",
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
