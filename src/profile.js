// Replace these four values. For a local PDF, place it in public/ and use '/resume.pdf'.
export const links = {
  github: "https://github.com/Vallabh-01",
  linkedin: "https://www.linkedin.com/in/vallabh-pandav",
  resume: "https://drive.google.com/file/d/1mp0r2NECbQ42LLkBf6YjOIXO3MCdKwmm/view?usp=sharing",
  email: "vallabh.pandav@outlook.com",
};

// Project buttons will appear only when their URLs are filled in.
export const projectLinks = {
  kisan: { demo: "https://digital-kisan-hub.onrender.com/", source: "" },
  drive: { demo: "", source: "" },
};

export function isConfigured(value) {
  return Boolean(value?.trim()) && !value.trim().startsWith("[");
}

export const internship = {
  role: "Developement Intern",
  company: "Ethosys Software Services India Pvt. Ltd.",
  dates: "Oct 2025 – Mar 2026",
  products: "TurnCloud HMS & ChiroCloud EHR",
  work: [
    "Developed and improved UI features across live EHR and HMS modules for US clinics.",
    "Diagnosed production issues through API debugging, SQL analysis, and client ticket investigation.",
    "Implemented client-requested enhancements and coordinated testing and production fixes.",
  ],
};

export const projects = [
  {
    id: "kisan",
    title: "Digital Kisan Hub",
    summary:
      "A dashboard for Maharashtra farmers to compare mandi prices, track crop trends and check local weather.",
    tags: ["React.js", "Node.js", "Express", "Firebase"],
    type: "Agriculture · Deployed on Vercel",
    overview:
      "Digital Kisan Hub is a full-stack agricultural platform that brings Maharashtra APMC market prices, historical trends, weather forecasts, and government schemes into a single dashboard, helping farmers make informed decisions.",
    features: [
      [
        "Market Intelligence",
        "Compare crop prices across APMC markets and visualize historical price trends through interactive charts.",
      ],
      [
        "Agricultural Insights",
        "Access weather forecasts and government scheme information through a unified dashboard.",
      ],
      [
        "Secure API Integration",
        "Integrated external APIs through a Node.js and Express backend to protect API keys, with Firebase Authentication for user access.",
      ],
    ],
  },
  {
    id: "drive",
    title: "Mini Drive",
    summary:
      "A file storage app with user authentication, encrypted files and large uploads split into smaller chunks.",
    tags: ["React.js", "Node.js", "Express", "MongoDB"],
    type: "Cloud storage · Full-stack web app",
    overview:
      "Mini Drive is a full-stack file storage application built with React, Node.js, Express, and MongoDB, designed to provide secure file management and efficient upload handling.",
    features: [
      [
        "Personal File Management",
        "Authenticated users can upload, store, and access their files within a dedicated storage space.",
      ],
      [
        "Chunked File Uploads",
        "Large files are divided into smaller chunks for efficient upload handling and server-side processing.",
      ],
      [
        "Secure File Storage",
        "Implemented file encryption to protect stored file contents and maintain data confidentiality.",
      ],
    ],
  },
];

export const roles = [
  "Frontend Developer",
  "Application Support Engineer",
  "Technical / Product Support (SaaS)",
  "L1 / L2 Support",
  "SQL Support",
  "Customer Success Engineer",
];
