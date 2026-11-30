export const about = [
  "I am studying at the University of Zambia and am set to graduate on 21 May 2027. My main interest is backend engineering: designing APIs and databases, connecting systems to the services people already use, and turning scattered information into data that can be analysed. My project work includes a study planning application that earned a Grade A and a team data project on Luanshya Municipal Council.",
  "I like to understand how the parts of a system fit together before building them, and I have taken that into technical leadership on team projects. I am looking for software engineering jobs and internships, freelance work and academic opportunities.",
];

export const education = {
  institution: "University of Zambia",
  status: "Degree in progress. Graduation set for 21 May 2027.",
};

export const approach = [
  {
    title: "Design the system first",
    detail: "Components, data flow and the database come before features.",
  },
  {
    title: "Be clear about what works",
    detail: "Working features, plans and concepts are labelled as what they are.",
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
      { name: "Django and Django REST Framework", evidence: ["studyplannerapp"] },
      { name: "API design", evidence: ["studyplannerapp"] },
      { name: "WhatsApp integration", evidence: ["mvula"] },
    ],
  },
  {
    title: "Data",
    skills: [
      { name: "PostgreSQL", evidence: ["studyplannerapp"] },
      { name: "Database design", evidence: ["mvula"] },
      { name: "Data workflows", evidence: ["rtsa-ai-for-public-good"] },
      { name: "Web scraping and data cleaning", evidence: ["luanshya-council-data"] },
    ],
  },
  {
    title: "Frontend",
    skills: [{ name: "React with Vite", evidence: ["studyplannerapp"] }],
  },
  {
    title: "Architecture and leadership",
    skills: [
      {
        name: "System architecture",
        evidence: ["mvula", "rtsa-ai-for-public-good", "studyplannerapp"],
      },
      { name: "Technical leadership", evidence: ["mvula", "rtsa-ai-for-public-good"] },
    ],
  },
];

export const experience: {
  title: string;
  entries: { title: string; detail: string; project?: string }[];
}[] = [
  {
    title: "Awards and results",
    entries: [
      {
        title: "UNDP AI for Good Challenge winner",
        detail: "Won as a member of Team Tesseract.",
        project: "rtsa-ai-for-public-good",
      },
      {
        title: "Grade A, StudyPlannerApp",
        detail: "Full-stack academic project.",
        project: "studyplannerapp",
      },
    ],
  },
  {
    title: "Leadership and hackathons",
    entries: [
      {
        title: "Technical Lead, Mvula",
        detail:
          "GreenCode / Garage48. Backend, architecture, database design and WhatsApp integration.",
        project: "mvula",
      },
      {
        title: "Technical leadership, RTSA AI for Public Good",
        detail: "Team Tesseract.",
        project: "rtsa-ai-for-public-good",
      },
    ],
  },
];

export const experienceToAdd = [
  "Internship and relevant work, with organisation, role and dates",
  "Public-service experience",
  "Dates and organisers for awards and hackathons",
];
