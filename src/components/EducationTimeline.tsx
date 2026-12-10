import { CalendarDays, MapPin } from "lucide-react";
import Badge from "./ui/Badge";

import type { Education } from "../types";

interface EducationTimelineProps {
  education: Education[];
}

function EducationTimeline({ education }: EducationTimelineProps) {
  return (
    <div className="relative">
      {/* TIMELINE LINE */}
      <div className="absolute left-1.75 top-3 h-[calc(100%-24px)] w-px bg-border sm:left-2.75" />

      <div className="space-y-10">
        {education.map((item) => (
          <article key={item.id} className="relative pl-10 sm:pl-16">
            {/* TIMELINE DOT */}

            <div className="absolute left-0 top-1 grid size-4 place-items-center rounded-full border-2 border-primary bg-surface sm:size-6">
              <div className="size-1.5 rounded-full bg-primary sm:size-2" />
            </div>

            {/* EDUCATION CARD */}
            <div className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-primary/50 sm:p-7">
              {/* QUALIFICATION */}

              <h3 className="font-display text-xl font-bold leading-snug text-foreground">
                {item.qualification}
              </h3>

              {/* INSTITUTION */}
              <p className="mt-2 font-medium text-primary">
                {item.institution}
              </p>

              {/* DATE AND LOCATION */}
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted">
                <span className="flex items-center gap-2">
                  <CalendarDays size={15} />

                  {item.startDate && `${item.startDate} — `}

                  {item.endDate}
                </span>

                {item.location && (
                  <span className="flex items-center gap-2">
                    <MapPin size={15} />

                    {item.location}
                  </span>
                )}
              </div>

              {/* DESCRIPTION */}
              {item.description && (
                <p className="mt-5 text-sm leading-7 text-muted">
                  {item.description}
                </p>
              )}

              {/* ACADEMIC HIGHLIGHTS */}
              {item.highlights && item.highlights.length > 0 && (
                <div className="mt-6">
                  <h4 className="mb-3 text-sm font-semibold text-foreground">
                    Areas of Study
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {item.highlights.map((highlight) => (
                      <Badge key={highlight} variant="neutral">
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default EducationTimeline;
