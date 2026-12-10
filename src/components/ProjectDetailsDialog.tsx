import { useEffect, useRef } from "react";

import { X, ExternalLink, CheckCircle2, Lightbulb } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import Badge from "./ui/Badge";
import Button from "./ui/Button";

import type { MouseEvent } from "react";
import type { Project } from "../types";

interface ProjectDetailsDialogProps {
  project: Project | null;

  onClose: () => void;
}

function ProjectDetailsDialog({ project, onClose }: ProjectDetailsDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    }

    if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      event.currentTarget.close();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby={project ? `${project.id}-dialog-title` : undefined}
      className="fixed inset-0 m-auto max-h-[88vh] w-[min(92vw,850px)] overflow-y-auto rounded-2xl border border-border bg-surface p-0 text-foreground shadow-2xl backdrop:bg-black/70">
      {project && (
        <div className="relative">
          {/* CLOSE BUTTON */}
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close project details"
            className="absolute right-5 top-5 z-10 grid size-10 place-items-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            <X size={20} />
          </button>

          {/* PROJECT IMAGE */}
          {project.image && (
            <img
              src={project.image.src}
              alt={project.image.alt}
              className="aspect-video w-full object-cover"
            />
          )}

          <div className="p-6 sm:p-10">
            {/* PROJECT HEADING */}
            <div className="flex flex-wrap gap-2">
              <Badge variant="primary">{project.category}</Badge>

              <Badge variant="neutral">
                {project.status === "completed" ? "Completed" : "In Progress"}
              </Badge>
            </div>

            <h2
              id={`${project.id}-dialog-title`}
              className="mt-5 max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">
              {project.title}
            </h2>

            <p className="mt-5 text-base leading-8 text-muted">
              {project.shortDescription}
            </p>

            {/* PROJECT DETAILS */}
            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              {/* PROBLEM */}
              <div>
                <h3 className="font-display text-lg font-bold">The Problem</h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {project.problem}
                </p>
              </div>

              {/* SOLUTION */}
              <div>
                <h3 className="font-display text-lg font-bold">The Solution</h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* OUTCOME */}
            {project.outcome && (
              <div className="mt-10 rounded-xl border border-primary/20 bg-primary/5 p-5">
                <h3 className="font-display font-bold">Project Outcome</h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {project.outcome}
                </p>
              </div>
            )}

            {/* FEATURES */}
            <div className="mt-10">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold">
                <CheckCircle2 size={19} className="text-primary" />
                Key Features
              </h3>

              <ul className="mt-4 space-y-3">
                {project.features.map((feature, index) => (
                  <li
                    key={`${project.id}-feature-${index}`}
                    className="flex items-start gap-3 text-sm leading-7 text-muted">
                    <CheckCircle2
                      size={17}
                      className="mt-1 shrink-0 text-primary"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* TECHNOLOGIES */}
            <div className="mt-10">
              <h3 className="font-display text-lg font-bold">
                Technologies Used
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <Badge key={technology} variant="primary">
                    {technology}
                  </Badge>
                ))}
              </div>
            </div>

            {/* LEARNINGS */}
            {project.learnings && project.learnings.length > 0 && (
              <div className="mt-10">
                <h3 className="flex items-center gap-2 font-display text-lg font-bold">
                  <Lightbulb size={19} className="text-accent" />
                  What I Learned
                </h3>

                <ul className="mt-4 space-y-3">
                  {project.learnings.map((learning, index) => (
                    <li
                      key={`${project.id}-learning-${index}`}
                      className="text-sm leading-7 text-muted">
                      • {learning}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* PROJECT LINKS */}
            <div className="mt-12 flex flex-wrap gap-4 border-t border-border pt-8">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:opacity-80 ">
                  <ExternalLink size={17} />
                  Visit Live Website
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-primary">
                  <FaGithub size={17} />
                  View GitHub Repository
                </a>
              )}
            </div>

            {/* CLOSE ACTION */}
            <div className="mt-8 flex justify-end">
              <Button
                variant="secondary"
                onClick={() => dialogRef.current?.close()}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default ProjectDetailsDialog;
