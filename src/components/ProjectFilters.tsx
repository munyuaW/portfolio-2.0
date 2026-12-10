import Button from "./ui/Button";

import type { ProjectCategory } from "../types";
type CategoryFilter = "All" | ProjectCategory;

interface ProjectFiltersProps {
  categories: ProjectCategory[];
  technologies: string[];
  selectedCategory: CategoryFilter;
  selectedTechnology: string;
  onCategoryChange: (category: CategoryFilter) => void;
  onTechnologyChange: (technology: string) => void;
}

function ProjectFilters({
  categories,
  technologies,
  selectedCategory,
  selectedTechnology,
  onCategoryChange,
  onTechnologyChange,
}: ProjectFiltersProps) {
  return (
    <div className="space-y-6">
      {/* CATEGORY FILTER */}
      <div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-muted">
          Project Category
        </p>

        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={selectedCategory === "All" ? "primary" : "secondary"}
            onClick={() => onCategoryChange("All")}>
            All Projects
          </Button>

          {categories.map((category) => (
            <Button
              key={category}
              size="sm"
              variant={selectedCategory === category ? "primary" : "secondary"}
              onClick={() => onCategoryChange(category)}>
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* TECH FILTER */}
      <div className="max-w-xs">
        <label
          htmlFor="technology-filter"
          className="mb-3 block text-sm font-semibold uppercase tracking-[0.2em] text-muted">
          Filter by Technology
        </label>

        <select
          id="technology-filter"
          value={selectedTechnology}
          onChange={(e) => onTechnologyChange(e.target.value)}
          className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20">
          <option value="All">All Technologies</option>

          {technologies.map((tech) => (
            <option key={tech} value={tech}>
              {tech}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default ProjectFilters;
