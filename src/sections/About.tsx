import { ArrowUpRight, MapPin } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Badge from "../components/ui/Badge";
import Container from "../components/ui/Container";
import { profile } from "../data/profile";
import Card from "../components/ui/Card";

function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-border bg-surface/40 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Who am I?"
          title="The person behind the code"
          description="Beyond writing code, I am interested in understanding problems, learning new things and building usefull web products."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Badge variant="primary">My Journey</Badge>
            <h3 className="mt-6 font-display text-2xl leading-relaxed sm:text-3xl">
              Turning curiosity into practical skills and meaningful projects
            </h3>

            <div className="mt-8 space-y-6 leading-8 text-muted">
              {profile.about.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-5 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                  <MapPin size={19} />
                </div>
                <div>
                  <p className="text-sm text-muted">Location</p>
                  <p className="mt-1 text-sm font-semibold">
                    {profile.location}
                  </p>
                </div>
              </div>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:opacity-80">
                Get in touch
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div>
            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-muted">
              What drives me
            </p>
            <div className="space-y-4">
              {profile.highlights.map((highlight, index) => (
                <Card
                  key={highlight.title}
                  className="group transition-all duration-300 hover:border-primary">
                  <div className="flex items-start gap-5">
                    <span className="font-display text-2xl font-bold text-primary">
                      0{index + 1}
                    </span>
                    <div>
                      <h4 className="font-display text-lg font-bold text-foreground">
                        {highlight.title}
                      </h4>
                      <p className="mt-3 text-sm leading-7 text-muted">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default About;
