import { Briefcase, MapPin, CalendarDays } from "lucide-react";

import Badge from "./ui/Badge";

import type { Experience } from "../types";

interface ExperienceTimelineProps {
  experiences: Experience[];
}

function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  return (
    <div className="relative">
      {/* VERTICAL TIMELINE LINE */}
      <div className="absolute left-1.75 top-3 h-[calc(100%-24px)] w-px bg-border sm:left-2.75" />

      <div className="space-y-10">
        {experiences.map((experience) => (
          <article key={experience.id} className="relative pl-10 sm:pl-16">
            {/* TIMELINE DOT */}

            <div className="absolute left-0 top-1 grid size-4 place-items-center rounded-full border-2 border-primary bg-surface sm:size-6">
              <div className="size-1.5 rounded-full bg-primary sm:size-2" />
            </div>

            {/* EXPERIENCE CARD */}
            <div className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-primary/50 sm:p-7">
              {/* HEADER */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {experience.role}
                  </h3>

                  <p className="mt-2 font-medium text-primary">
                    {experience.organization}
                  </p>
                </div>

                <Badge variant="neutral">
                  {experience.employmentType ?? "Professional Experience"}
                </Badge>
              </div>

              {/* DATE AND LOCATION */}
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted">
                <span className="flex items-center gap-2">
                  <CalendarDays size={15} />

                  {experience.startDate}

                  {" — "}

                  {experience.endDate ?? "Present"}
                </span>

                {experience.location && (
                  <span className="flex items-center gap-2">
                    <MapPin size={15} />

                    {experience.location}
                  </span>
                )}
              </div>

              {/* DESCRIPTION */}
              <p className="mt-5 text-sm leading-7 text-muted">
                {experience.description}
              </p>

              {/* RESPONSIBILITIES */}
              <div className="mt-6">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Briefcase size={16} className="text-primary" />
                  Key Responsibilities
                </h4>

                <ul className="mt-4 space-y-3">
                  {experience.responsibilities.map((item, index) => (
                    <li
                      key={`${experience.id}-responsibility-${index}`}
                      className="flex items-start gap-3 text-sm leading-6 text-muted">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />

                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* ACHIEVEMENTS */}
              {experience.achievements &&
                experience.achievements.length > 0 && (
                  <div className="mt-6 border-t border-border pt-5">
                    <h4 className="text-sm font-semibold text-foreground">
                      Key Achievements
                    </h4>

                    <ul className="mt-3 space-y-2">
                      {experience.achievements.map((item, index) => (
                        <li
                          key={`${experience.id}-achievement-${index}`}
                          className="text-sm leading-6 text-muted">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default ExperienceTimeline;
