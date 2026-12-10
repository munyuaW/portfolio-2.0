// Using a union type to restrict project categories
export type ProjectCategory =
  | "Website"
  | "Web Application"
  | "AI Application"
  | "Other";

// A project is either finnished or ongoing
export type ProjectStatus = "completed" | "in-progress";

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  id: string;

  title: string;

  category: ProjectCategory;

  status: ProjectStatus;

  shortDescription: string;

  // project case study info
  problem: string;

  solution: string;

  outcome?: string;

  features: string[];

  learnings?: string[];
  //
  technologies: string[];

  image?: ProjectImage;

  liveUrl?: string;

  githubUrl?: string;

  featured: boolean;
}
