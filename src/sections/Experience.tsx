import Container from "../components/ui/Container";
import SectionHeading from "../components/SectionHeading";
import ExperienceTimeline from "../components/ExperienceTimeline";
import EducationTimeline from "../components/EducationTimeline";
import { experiences } from "../data/experience";
import { education } from "../data/education";

function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-border py-24 sm:py-32">
      <Container size="wide">
        {/* SECTION HEADING */}

        <div className="mb-16">
          <SectionHeading
            eyebrow="My Journey"
            title="Experience & Education"
            description="
              My professional journey combines scientific training,
              practical laboratory experience and a growing passion for software development."
            align="center"
          />
        </div>

        {/* TWO-COLUMN LAYOUT */}
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-12">
          {/* PROFESSIONAL EXPERIENCE */}
          <div>
            <div className="mb-10">
              <h3 className="font-display text-2xl font-bold text-foreground">
                Professional Experience
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                Practical experience, responsibilities and professional growth.
              </p>
            </div>

            <ExperienceTimeline experiences={experiences} />
          </div>

          {/* EDUCATION */}
          <div>
            <div className="mb-10">
              <h3 className="font-display text-2xl font-bold text-foreground">
                Education
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                The academic foundation behind my professional journey.
              </p>
            </div>

            <EducationTimeline education={education} />
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Experience;
