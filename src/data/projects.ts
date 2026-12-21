export type ProjectStatus = "Live" | "Demo" | "In development";

export type Project = {
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  url?: string;
  featured: boolean;
  year: string;
};

export const projects: Project[] = [
  {
    slug: "mathventure",
    title: "MathVenture",
    category: "Education technology",
    status: "Live",
    description:
      "A digital learning experience designed to make mathematics more engaging and accessible.",
    longDescription:
      "MathVenture is an math education-focused digital product. This portfolio entry is ready for a fuller case study: add the challenge, your role, key features, outcomes, and screenshots as the project evolves.",
    image: "/projects/Pre-Launch_Raw_Video-C-VPUXak.mp4",
    technologies: ["Next.js", "TypeScript", "Education"],
    url: "https://mathventurenp.com",
    featured: true,
    year: "2026"
  },
  {
    slug: "tkm-group",
    title: "TKM Group Nepal",
    category: "Corporate website",
    status: "Live",
    description:
      "A corporate web presence created to introduce the organization and its work online.",
    longDescription:
      "TKM Group Nepal is a live website provided to client for their gold/silver production management. Use this case-study page to explain the business context, design decisions, implementation, and the value delivered. Replace the sample copy with verified project details.",
    image: "/projects/tkmgroup_mis-DgkpbAi4.mp4",
    technologies: ["Next.js", "Web design", "Responsive UI"],
    url: "https://tkmgroupnp.com",
    featured: true,
    year: "2026"
  },
  {
    slug: "school-digital-twin",
    title: "School Digital Twin",
    category: "Uni-Management concept",
    status: "Demo",
    description:
      "A smart digital representation of a school designed to connect academic activities, resources, people, and operations in one unified environment.",
    longDescription:
      "School Digital Twin is a concept project. Add screenshots, prototype links, feature notes, and a clear explanation of what is interactive in the demo before publishing it as a public showcase.",
    image: "/projects/schooldigitaltwin.mp4",
    technologies: ["Next.js", "TypeScript", "UI concept"],
    featured: false,
    year: "Concept"
  },
  {
    slug: "concept-graph",
    title: "Concept Graph",
    category: "Code Learning with concept",
    status: "In development",
    description:
      "A visual knowledge-mapping experience designed to connect concepts, uncover relationships, and make learning more structured and interconnected.",
    longDescription:
      "Concept Graph is an in-development project. This page can be updated with its goals, design previews, technology choices, and launch information when those details are ready.",
    image: "/projects/concept-graph.mp4",
    technologies: ["React", "Next.js", "E-commerce"],
    featured: false,
    year: "In progress"
  }
];

export const featuredProjects = projects.filter((project) => project.featured);
