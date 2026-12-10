export type SkillCategory =
  | "Frontend"
  | "Languages"
  | "Tools & Workflow"
  | "Backend"
  | "Fullstack";

export type SkillStatus = "used" | "learning";

export interface Skill {
  id: string;

  name: string;

  category: SkillCategory;

  status: SkillStatus;
}

export interface SkillCategoryInfo {
  id: SkillCategory;

  title: string;

  description: string;
}
