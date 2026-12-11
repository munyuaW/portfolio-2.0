import { useState } from "react";
import { Mail, Send } from "lucide-react";

import Container from "../components/ui/Container";
import SectionHeading from "../components/SectionHeading";
import SocialLinks from "../components/SocialLinks";
import { profile } from "../data/profile";

type FormStatus = "idle" | "loading" | "success" | "error";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<FormStatus>("idle");

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus("loading");

    try {
      const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

      if (!endpoint) {
        throw new Error("Form endpoint is missing");
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Message submission failed.");
      }

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.log("Contact form error:", error);
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-24">
      <Container>
        <SectionHeading
          eyebrow="Get in touch"
          title="Let's work together"
          description="Have a project, opportunity, or question? I'd love to hear from you."
          align="center"
        />

        <div className="mx-auto mt-12 grid max-w-5xl gap-12 md:grid-cols-2">
          {/* Contact information */}
          <div>
            <h3 className="text-2xl font-semibold text-foreground">
              Let's start a conversation
            </h3>

            <p className="mt-4 leading-relaxed text-muted">
              I'm open to discussing web development opportunities,
              internship, collaborations, and interesting projects.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <Mail className="text-primary" size={20} />

              <a
                href={`mailto:${profile.email}`}
                className="text-foreground hover:text-primary">
                {profile.email}
              </a>
            </div>

            <div className="mt-8">
              <SocialLinks />
            </div>
          </div>

          {/* Contact form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-foreground">
                Your name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-foreground outline-none focus:border-primary"
                placeholder="Jane Doe"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-foreground">
                Email address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-foreground outline-none focus:border-primary"
                placeholder="janedoe@mail.com"
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-medium text-foreground">
                Subject
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-foreground outline-none focus:border-primary"
                placeholder="Project inquiry"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-foreground">
                Message
              </label>

              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full resize-y rounded-lg border border-border bg-surface px-4 py-3 text-foreground outline-none focus:border-primary"
                placeholder="Write your message..."
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
              <Send size={18} />

              {status === "loading" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <p role="status" className="text-sm text-green-600">
                Your message has been sent successfully!
              </p>
            )}

            {status === "error" && (
              <p role="alert" className="text-sm text-red-500">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>
      </Container>
    </section>
  );
}
