export const about = [
  "I am completing a BSc in Computer Science (Software Engineering) at the University of Zambia, with graduation expected on 21 May 2027. My main interest is backend engineering: system architecture, database design, secure deployment and data governance, with applied machine learning and data pipelines alongside. My project work includes a study planning application that earned a Grade A and a team data project on Luanshya Municipal Council.",
  "I like to understand how the parts of a system fit together before building them, and I have taken that into technical leadership on team projects. I am looking for software engineering jobs and internships, freelance work and academic opportunities.",
];

export const education = {
  institution: "University of Zambia",
  degree: "BSc Computer Science (Software Engineering)",
  status: "Expected graduation: 21 May 2027",
};

export const approach = [
  {
    title: "Design the system first",
    detail: "Components, data flow and the database come before features.",
  },
  {
    title: "Protect people's data",
    detail: "Consent, pseudonymisation, audit trails and data isolation are part of the design.",
  },
  {
    title: "Credit the team",
    detail: "My own contribution is described separately from shared results.",
  },
];

/** Each skill lists the projects (by slug) that show it in use. */
export const skillGroups: { title: string; skills: { name: string; evidence: string[] }[] }[] = [
  {
    title: "Backend and integrations",
    skills: [
      {
        name: "Python, Django and Django REST Framework",
        evidence: ["studyplannerapp", "agripal"],
      },
      { name: "REST API design", evidence: ["studyplannerapp"] },
      { name: "WhatsApp integration and SMS and USSD channel design", evidence: ["mvula"] },
      { name: "Weather data with Open-Meteo", evidence: ["mvula"] },
    ],
  },
  {
    title: "Databases and security",
    skills: [
      { name: "PostgreSQL and relational design", evidence: ["studyplannerapp"] },
      { name: "Pseudonymisation and audit logging", evidence: ["rtsa-01", "mvula"] },
    ],
  },
  {
    title: "Data and machine learning",
    skills: [
      { name: "Web scraping and data cleaning", evidence: ["luanshya-council-data"] },
      { name: "Cosine-similarity matching", evidence: ["studyplannerapp"] },
      { name: "Machine-learning models for crop recommendation", evidence: ["agripal"] },
    ],
  },
  {
    title: "Deployment and tools",
    skills: [
      { name: "Docker and Dokploy", evidence: ["rtsa-01"] },
      { name: "Git workflows and repository management", evidence: ["rtsa-01"] },
    ],
  },
  {
    title: "Frontend",
    skills: [{ name: "React with Vite", evidence: ["studyplannerapp"] }],
  },
  {
    title: "Architecture and leadership",
    skills: [
      { name: "System architecture", evidence: ["mvula", "rtsa-01", "studyplannerapp"] },
      { name: "Technical leadership", evidence: ["mvula", "rtsa-01"] },
    ],
  },
];

export const experience: {
  title: string;
  entries: { title: string; detail: string; project?: string; href?: string }[];
}[] = [
  {
    title: "Awards and results",
    entries: [
      {
        title: "UNDP AI for Good Challenge winner",
        detail: "Won as a member of Team Tesseract with RTSA-01, 19 November 2026.",
        project: "rtsa-01",
      },
      {
        title: "Grade A, StudyPlannerApp",
        detail: "Final-year project, University of Zambia, 2026.",
        project: "studyplannerapp",
      },
    ],
  },
  {
    title: "Technical leadership",
    entries: [
      {
        title: "Technical Lead and Platform Engineer, RTSA-01",
        detail: "Led technical governance and deployment for a five-person team, 2026.",
        project: "rtsa-01",
      },
      {
        title: "Technical Lead, Mvula",
        detail: "GreenCode Hackathon, Garage48, 2026.",
        project: "mvula",
      },
      {
        title: "Deputy Head Boy, Libala Secondary School",
        detail: "School leadership role.",
      },
    ],
  },
  {
    title: "Certificates",
    entries: [
      {
        title: "CCNA: Introduction to Networks",
        detail:
          "Course completion certificate, Cisco Networking Academy through the University of Zambia. 17 April 2025.",
        href: "/certificates/ccna-introduction-to-networks.pdf",
      },
      {
        title: "NDG Linux Unhatched",
        detail: "Course completion certificate, Cisco Networking Academy. 28 October 2024.",
        href: "/certificates/ndg-linux-unhatched.pdf",
      },
      {
        title: "IT Essentials: PC Hardware and Software",
        detail: "Course completion certificate, Cisco Networking Academy. 30 August 2024.",
        href: "/certificates/it-essentials.pdf",
      },
    ],
  },
  {
    title: "Public service",
    entries: [
      {
        title: "Poll Staff, Electoral Commission of Zambia",
        detail:
          "August 2021 and August 2026. Supported voter verification, registration procedures and polling-station logistics.",
      },
      {
        title: "Seasonal Data Clerk, Examinations Council of Zambia",
        detail:
          "November 2021 to March 2022. Processed, verified and audited national candidate examination records and certificates.",
      },
    ],
  },
];

export const experienceToAdd: string[] = [];
