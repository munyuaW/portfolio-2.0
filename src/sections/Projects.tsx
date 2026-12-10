import { useState } from "react";

import { projects } from "../data/projects";
import Container from "../components/ui/Container";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import ProjectFilters from "../components/ProjectFilters";
import ProjectDetailsDialog from "../components/ProjectDetailsDialog";

type CategoryFilter = "All" | ProjectCategory;
import type { Project, ProjectCategory } from "../types";

function Projects() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All");
  const [selectedTechnology, setSelectedTechnology] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = Array.from(
    new Set(projects.map((project) => project.category)),
  );

  const technologies = Array.from(
    new Set(projects.flatMap((project) => project.technologies)),
  ).sort();

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      selectedCategory === "All" || project.category === selectedCategory;

    const matchesTechnology =
      selectedTechnology === "All" ||
      project.technologies.includes(selectedTechnology);

    return matchesCategory && matchesTechnology;
  });

  const featuredProjects = filteredProjects.filter(
    (project) => project.featured,
  );

  const otherProjects = filteredProjects.filter((project) => !project.featured);

  function resetFilters() {
    setSelectedCategory("All");

    setSelectedTechnology("All");
  }

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-border bg-surface/40 py-24 sm:py-32">
      <Container size="wide">
        {/* SECTION HEADING */}
        <div className="mb-16">
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects that tell a story."
            description="
              A collection of projects I've built to solve
              problems, explore technologies and turn ideas
              into practical digital experiences."
            align="center"
          />
        </div>

        {/* PROJECT FILTERS */}
        <div
          className="mb-12 rounded-2xl border border-border bg-surface
          p-6 sm:p-8">
          <ProjectFilters
            categories={categories}
            technologies={technologies}
            selectedCategory={selectedCategory}
            selectedTechnology={selectedTechnology}
            onCategoryChange={setSelectedCategory}
            onTechnologyChange={setSelectedTechnology}
          />

          <p className="mt-6 border-t border-border pt-5 text-sm text-muted">
            Showing{" "}
            <span className="font-semibold text-foreground">
              {filteredProjects.length}
            </span>{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
          </p>
        </div>

        {/* PROJECT CONTENT */}
        {filteredProjects.length > 0 ?
          <div className="space-y-16">
            {/* FEATURED PROJECTS */}
            {featuredProjects.length > 0 && (
              <div className="space-y-6">
                <h3 className="font-display text-xl font-bold text-foreground">
                  Featured Project
                </h3>

                {featuredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onViewDetails={setSelectedProject}
                  />
                ))}
              </div>
            )}

            {/* OTHER PROJECTS */}
            {otherProjects.length > 0 && (
              <div className="space-y-6">
                <h3 className="font-display text-xl font-bold text-foreground">
                  More Projects
                </h3>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {otherProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onViewDetails={setSelectedProject}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        : /* EMPTY STATE */

          <div className="rounded-2xl border border-border bg-surface px-6 py-20 text-center">
            <h3 className="font-display text-xl font-bold">
              No projects found.
            </h3>

            <p className="mt-3 text-sm text-muted">
              Try selecting a different category or technology.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 text-sm font-semibold text-primary underline-offset-4 hover:underline">
              Clear filters
            </button>
          </div>
        }
      </Container>

      {/* PROJECT DETAILS DIALOG */}
      <ProjectDetailsDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default Projects;
