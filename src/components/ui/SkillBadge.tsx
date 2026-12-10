import { BookOpen, CheckCircle2 } from "lucide-react";
import type { Skill } from "../../types";
import Badge from "./Badge";

interface SkillBadgeProps {
  skill: Skill;
}

function SkillBadge({ skill }: SkillBadgeProps) {
  const isLearning = skill.status === "learning";
  return (
    <li className="flex flex-col gap-3 rounded-xl border border-border bg-background p-4 transition-colors hover:border-primary sm:flex-row sm:items-center sm:justify-between">
      <span className="font-semibold text-foreground">{skill.name}</span>

      <Badge variant={isLearning ? "secondary" : "primary"}>
        <span className="inline-flex items-center gap-1.5">
          {isLearning ?
            <BookOpen size={13} aria-hidden="true" />
          : <CheckCircle2 size={13} aria-hidden="true" />}

          {isLearning ? "Currently learning" : "Used in projects"}
        </span>
      </Badge>
    </li>
  );
}

export default SkillBadge;
