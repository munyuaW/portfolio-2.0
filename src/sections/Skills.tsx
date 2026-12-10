import { Code } from "lucide-react";

import Badge from "../components/ui/Badge";
import Card from "../components/ui/Card";
import Container from "../components/ui/Container";
import SkillBadge from "../components/ui/SkillBadge";
import { skillCategories, skills } from "../data/skills";
import SectionHeading from "./../components/SectionHeading";

function Skills() {
  const skillsCards = skillCategories.map((category) => {
    const categorySkills = skills.filter(
      (skill) => skill.category === category.id,
    );

    const skillsLi = categorySkills.map((skill) => (
      <SkillBadge key={skill.id} skill={skill} />
    ));

    return (
      <Card key={category.id} className="h-full">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="mb-4 grid place-items-center size-11 rounded-xl bg-primary/10 text-primary">
              <Code size={22} />
            </div>
            <h3 className="font-display text-xl font-bold text-foreground">
              {category.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted">
              {category.description}
            </p>
          </div>
          <Badge variant="neutral">{categorySkills.length}</Badge>
        </div>
        <ul className="mt-8 space-y-3">{skillsLi}</ul>
      </Card>
    );
  });
  return (
    <section
      id="skills"
      className="scroll-mt-24 border-t border-border py-24 sm:py-32">
      <Container>
        {/* Header */}
        <div className="mb-16">
          <SectionHeading
            eyebrow="Tech and Tools"
            title="My technical toolkit"
            description="Technologies and tools I use to build projects, solve problems and continuously improve my frontend development skills."
            align="center"
          />
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillsCards}
        </div>

        {/* Footnote */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-sm text-muted">
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-primary" />
            Used in projects
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-accent" />
            Currently learning
          </span>
        </div>
        <p className="mt-4 text-center text-xs leading-6 text-muted">
          My skills are continuously evolving as I build projects and explore
          new technologies.
        </p>
      </Container>
    </section>
  );
}

export default Skills;
