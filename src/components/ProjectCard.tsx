import { ArrowUpRight, Code2, Globe } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import Card from "./ui/Card";
import Badge from "./ui/Badge";
import Button from "./ui/Button";

import type { Project } from "../types";

interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
}

function ProjectCard({ project, onViewDetails }: ProjectCardProps) {
  const isFeatured = project.featured;
  const isCompleted = project.status === "completed";

  return (
    <Card className="relative h-full overflow-hidden p-0 transition-all duration-300 hover:border-primary group">
      <div
        className={`h-full flex flex-col ${isFeatured ? "lg:grid lg:grid-cols-[1.1fr_0.9fr]" : ""}`}>
        {/* IMAGE */}
        <div
          className={`overflow-hidden bg-surface-raised ${isFeatured ? "aspect-video lg:aspect-auto lg:min-h-90" : "aspect-video"}`}>
          {project.image ?
            <img
              src={project.image.src}
              alt={project.image.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          : <div className="flex h-full min-h-48 flex-col items-center justify-center gap-4 text-primary">
              <Code2 size={48} strokeWidth={1.2} />
              <span className="text-muted text-sm">Project Preview</span>
            </div>
          }

          {/* LABEL: FEATURED */}

          {isFeatured && (
            <div className="absolute left-0 -top-1">
              <Badge variant="primary">Featured</Badge>
            </div>
          )}
        </div>

        {/* PROJECT INFO */}
        <div className="flex flex-1 flex-col p-2 sm:p-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="neutral">{project.category}</Badge>
            <Badge variant={isCompleted ? "primary" : "secondary"}>
              {isCompleted ? "Completed" : "In Progress"}
            </Badge>
          </div>

          <h3 className="mt-5 font-display text-2xl font-bold text-foreground">
            {project.title}
          </h3>

          <p className="mt-4 text-muted leading-7 text-sm">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap gap-1">
            {project.technologies.slice(0, 4).map((tech) => (
              <Badge key={tech} variant="neutral">
                {tech}
              </Badge>
            ))}

            {project.technologies.length > 4 && (
              <Badge variant="neutral">
                +{project.technologies.length - 4} more
              </Badge>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-border pt-6 mt-8">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:opacity-80">
                <Globe size={17} />
                Live Site
                <ArrowUpRight size={15} />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} Github repository`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-primary">
                <FaGithub size={17} />
                Github
              </a>
            )}

            <Button
              variant="ghost"
              size="sm"
              className="ml-auto"
              aria-haspopup="dialog"
              onClick={() => onViewDetails(project)}>
              Case Study
              <ArrowUpRight size={16} />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
export default ProjectCard;
