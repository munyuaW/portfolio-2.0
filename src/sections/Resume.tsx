import { Download, ExternalLink, FileText } from "lucide-react";

import Container from "../components/ui/Container";
import SectionHeading from "../components/SectionHeading";

export default function Resume() {
  return (
    <section id="resume" className="py-24">
      <Container>
        <SectionHeading
          eyebrow="My background"
          title="Resume"
          description="Explore my professional background, education, and technical skills."
          align="center"
        />

        <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-border bg-surface p-8 text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <FileText size={30} />
          </div>

          <h3 className="mt-6 text-xl font-semibold text-foreground">
            My Professional Resume
          </h3>

          <p className="mt-3 text-muted">
            View or download my resume to learn more about my education,
            professional experience, and development journey.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View my resume"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-medium text-white transition hover:opacity-90">
              <ExternalLink size={18} />
              View Resume
            </a>

            <a
              href="/resume.pdf"
              download="Munyua-CV.pdf"
              aria-label="Download my resume"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 font-medium text-foreground transition hover:bg-surface">
              <Download size={18} />
              Download Resume
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
