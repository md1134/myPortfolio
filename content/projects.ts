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
      "A road-risk decision-support prototype for the Road Transport and Safety Agency, built by a team of five on synthetic data.",
    role: "Technical Lead and Platform Engineer",
    result: "Team Tesseract won the UNDP AI for Good Challenge",
    overview: [
      "RTSA-01 is a road-risk decision-support prototype for the Road Transport and Safety Agency (RTSA). Team Tesseract built it with the University of Zambia AI UniPod for the UNDP AI for Good Challenge.",
      "Because the work involves sensitive road-safety information, this page describes the approach and shows only the sign-in screens. Everything in the prototype ran on synthetic practice data, which describes no real place, person or vehicle.",
    ],
    problem: [
      "The RTSA Safety Department and its Statistics and Research team need to decide where to focus road-safety work, and they need to be able to explain why.",
    ],
    solution: [
      "The system gives ranked, evidence-backed risk indications for locations, drivers and vehicles. A record gets a higher tier when more of its recorded indicators fall outside the range seen across the population and match more patterns that road-safety research links to higher risk. Indicators that move together are counted once, and every figure names what contributed to it.",
      "It is built to support the officer, not replace them. It is advisory only, it describes risk and never culpability, and no figure is a finding about a person.",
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
      { name: "Authenticator-app sign-in" },
    ],
    decisions: [
      "Advisory only: the decision stays with the officer.",
      "Risk, never culpability: no figure is a finding about a person.",
      "Every figure shows its evidence and how complete the record is assumed to be.",
      "Personal identifiers are pseudonymised, and re-identification needs two people to approve it.",
      "Audit logs are hash-chained, so tampering with earlier entries can be detected.",
      "Sign-in uses a code sent to a work email or a username and password, then a code from an authenticator app. Repeated failed attempts lock the account, every sign-in is logged, and the administrator creates accounts.",
      "A pinned lockfile and three-stage Docker build make deployments reproducible.",
    ],
    outcome: [
      "Team Tesseract won the UNDP AI for Good Challenge on 19 November 2026. The award belongs to the team.",
    ],
    links: [
      {
        label: "UNDP Zambia announcement on LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7529603144381730816/",
      },
      {
        label: "Prototype sign-in page (authorised users only)",
        href: "https://rtsa.samuelkaoma.dev",
      },
    ],
    screenshots: [
      {
        src: "/screenshots/rtsa-sign-in.jpg",
        alt: "RTSA-01 sign-in page. A notice says every figure is computed from synthetic practice data. The page is titled Road risk decision support and states three principles: advisory only, risk never culpability, and every figure shows its evidence. A sign-in form is on the right.",
        caption:
          "The sign-in page states the design principles and carries a synthetic-data notice. Only the sign-in screens are shown, because the project is confidential.",
        width: 1600,
        height: 1040,
      },
      {
        src: "/screenshots/rtsa-authenticator-code.jpg",
        alt: "RTSA-01 second sign-in step asking for the six-digit code from an authenticator app.",
        caption: "Second step: a six-digit code from the officer's authenticator app.",
        width: 1600,
        height: 888,
      },
    ],
    toAdd: [
      "The prototype link is on a domain that is not yours: check with its owner that you may link to it",
      "An architecture diagram that is safe to publish",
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
    kind: "Final-year project, University of Zambia, 2026",
    featured: true,
    summary:
      "A web study planner that matches University of Zambia students for group study, using cosine similarity on their strengths, weaknesses and free time.",
    role: "Project idea, backend architecture, infrastructure and the peer-matching engine",
    result: "Grade A",
    overview: [
      "StudyPlannerApp is a final-year project in the Department of Computing and Informatics at the University of Zambia. A student rates how strong they are in each course and how much help they need, and the app proposes a study partner whose strengths cover those needs.",
      "The project and the idea were mine. I built it with Phil Samakayi, who created the shared repository we used. The code is a Django REST API behind a React frontend, with PostgreSQL storing the data.",
    ],
    problem: [
      "Students often study alone, and it is hard to find a peer who is strong where you are weak and free at the same time.",
    ],
    solution: [
      "Each student rates their strength and their need for support in a course on a scale of 1 to 5, and marks the weekly time blocks when they are free. The matcher then suggests a partner and gives a relevance score.",
      "For a match, the student can schedule a GroupStudy session, mark it complete or cancel it, and rate it from 1 to 5. The ratings feed a metric that compares the share of ratings of 4 or more with a 75 percent relevance target.",
      "Around the matcher, the app has a personal study planner with no double-booking, subject goals with target dates, and a dashboard reminder for any session starting in the next 24 hours.",
    ],
    contribution: [
      "I wrote the first working version of the app, including the peer-matching engine that uses cosine similarity.",
      "I engineered the core backend architecture and infrastructure, including the PostgreSQL configuration, the relational models and the REST APIs.",
      "I moved the database to PostgreSQL ahead of deployment, and made the account role read-only at registration so nobody can give themselves administrator rights.",
      "I contributed the React application setup and the API integration.",
      "Phil Samakayi, my project partner, created the shared repository, wrote the automated back-end test suite and built many of the planner, reminder and GroupStudy features.",
    ],
    architecture: {
      steps: [
        {
          name: "React frontend",
          detail: "React 18 and Vite, calling the API with token-based sign-in",
        },
        {
          name: "Django REST API",
          detail: "Separate apps for accounts, subjects, assessments, scheduling and matching",
        },
        {
          name: "Matching engine",
          detail:
            "NumPy and scikit-learn compare each student's needs with each candidate's strengths",
        },
        {
          name: "PostgreSQL",
          detail: "Relational models for students, assessments, slots, matches and feedback",
        },
      ],
    },
    technology: [
      { name: "Django and Django REST Framework", why: "The API, with JWT tokens for sign-in." },
      {
        name: "PostgreSQL",
        why: "Relational storage for students, assessments, availability and matches.",
      },
      { name: "React and Vite", why: "The student-facing interface." },
      { name: "NumPy and scikit-learn", why: "Cosine similarity for the matching engine." },
    ],
    decisions: [
      "How a match is scored: a student's need is their weakness and their lack of strength in the course. A candidate's offer is their strength and their lack of weakness. The engine compares the two with cosine similarity.",
      "If two students share no free time slot, the score is multiplied by 0.75, so a good but unschedulable match ranks lower.",
      "The README lists known limitations: cosine similarity ignores how strong a candidate is, so proportional profiles can tie; the availability check needs an exact slot match, not an overlap; and there is no accept or decline step for a proposed partner.",
    ],
    outcome: [
      "I received a Grade A for this project.",
      "The repository includes more than 90 automated back-end tests and Unified Process documentation with UML diagrams.",
    ],
    links: [
      { label: "Source code on GitHub", href: "https://github.com/Phil-Samakayi/StudyPlannerApp" },
    ],
    screenshots: [
      {
        src: "/screenshots/spa-peer-match.jpg",
        alt: "StudyPlannerApp peer matcher. A student selects the course CSC4004 Projects and the app reports a match with a relevance score of 99 percent.",
        caption:
          "The peer matcher suggests a study partner for a chosen course, with a relevance score.",
        width: 1600,
        height: 838,
      },
      {
        src: "/screenshots/spa-self-assessment.jpg",
        alt: "Subject self-assessment form with two sliders from 1 to 5: strength score and need for support.",
        caption:
          "Self-assessment: how strong the student is in a subject, and how much support they need.",
        width: 1600,
        height: 837,
      },
      {
        src: "/screenshots/spa-availability.jpg",
        alt: "Weekly recurring availability grid. Time blocks from 8 AM to 8 PM run down the side and days of the week run across, with available blocks highlighted.",
        caption:
          "Weekly availability grid, used to line up students who are free at the same time.",
        width: 1600,
        height: 899,
      },
      {
        src: "/screenshots/spa-study-sessions.jpg",
        alt: "My Study Sessions tab with a reminder banner for a session in the next 24 hours and a form to plan a new session.",
        caption:
          "Personal study sessions, with a reminder for anything starting in the next 24 hours.",
        width: 1600,
        height: 882,
      },
      {
        src: "/screenshots/spa-dashboard.jpg",
        alt: "StudyPlannerApp dashboard showing active peer matches and group study sessions. Another student's name is hidden.",
        caption:
          "The dashboard: active matches and scheduled group sessions. Another student's name is hidden.",
        width: 1600,
        height: 840,
      },
    ],
    toAdd: [
      "Confirm Phil is happy to be named and for you to link to his repository",
      "A deployed link, if the app is hosted anywhere",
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
