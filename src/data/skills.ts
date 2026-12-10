import type { Skill, SkillCategoryInfo } from "../types";

export const skillCategories: SkillCategoryInfo[] = [
  {
    id: "Frontend",

    title: "Frontend Development",

    description:
      "Technologies I use to build responsive and interactive user interfaces.",
  },

  {
    id: "Languages",

    title: "Programming Languages",

    description:
      "Languages I use to build applications and strengthen my programming fundamentals.",
  },

  {
    id: "Tools & Workflow",

    title: "Tools & Workflow",

    description:
      "Tools that support my development workflow, collaboration and productivity.",
  },

  {
    id: "Backend",

    title: "Backend Development",

    description:
      "Technologies I use to build server-side applications, APIs and databases.",
  },

  {
    id: "Fullstack",

    title: "Fullstack Frameworks",

    description:
      "Technologies I use to build fullstack applications, combining frontend and backend development.",
  },
];

export const skills: Skill[] = [
  // FRONTEND

  {
    id: "html",
    name: "HTML",
    category: "Frontend",
    status: "used",
  },

  {
    id: "css",
    name: "CSS",
    category: "Frontend",
    status: "used",
  },

  {
    id: "react",
    name: "React",
    category: "Frontend",
    status: "used",
  },

  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Frontend",
    status: "used",
  },

  // PROGRAMMING LANGUAGES

  {
    id: "javascript",
    name: "JavaScript",
    category: "Languages",
    status: "used",
  },

  {
    id: "typescript",
    name: "TypeScript",
    category: "Languages",
    status: "learning",
  },

  {
    id: "python",
    name: "Python",
    category: "Languages",
    status: "learning",
  },

  // TOOLS & WORKFLOW

  {
    id: "git",
    name: "Git",
    category: "Tools & Workflow",
    status: "used",
  },

  {
    id: "github",
    name: "GitHub",
    category: "Tools & Workflow",
    status: "used",
  },

  {
    id: "vite",
    name: "Vite",
    category: "Tools & Workflow",
    status: "used",
  },

  {
    id: "vscode",
    name: "VS Code",
    category: "Tools & Workflow",
    status: "used",
  },

  //   BACKEND
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",
    status: "learning",
  },

  {
    id: "express",
    name: "Express.js",
    category: "Backend",
    status: "learning",
  },

  {
    id: "mongodb",
    name: "MongoDB",
    category: "Backend",
    status: "learning",
  },

  //   FULLSTACK
  {
    id: "nextjs",
    name: "Next.js",
    category: "Fullstack",
    status: "learning",
  },
];
