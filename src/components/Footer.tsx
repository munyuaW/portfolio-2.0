import { Mail } from "lucide-react";
import { FaGithub, FaWhatsapp } from "react-icons/fa";

import Container from "./ui/Container";
import { navigationItems } from "../data/navigationItems";
import { profile } from "../data/profile";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface py-12">
      <Container size="wide">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Branding */}
          <div>
            <a
              href="#home"
              className="font-display text-2xl font-bold tracking-tight text-foreground">
              Munyua<span className="text-primary">.</span>
            </a>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Web developer passionate about building accessible, responsive,
              and user-friendly web experiences.
            </p>
          </div>

          {/* Quick navigation */}
          <div>
            <h3 className="font-semibold text-foreground">Quick Links</h3>

            <ul className="mt-4 grid grid-cols-2 gap-3">
              {navigationItems.map(({ id, label, href }) => (
                <li key={id}>
                  <a
                    href={href}
                    className="text-sm text-muted transition-colors hover:text-primary">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social links */}
          <div>
            <h3 className="font-semibold text-foreground">Let's Connect</h3>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              Interested in working together, discussing a project or have
              internship opportunities? Feel free to get in touch.
            </p>

            <div className="mt-5 flex items-center gap-4">
              <a
                href="https://github.com/munyuaW"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-muted transition-colors hover:text-primary">
                <FaGithub size={21} />
              </a>

              <a
                href="https://wa.me/254104669936"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on Whatsapp"
                className="text-muted transition-colors hover:text-primary">
                <FaWhatsapp size={21} />
              </a>

              <a
                href={`mailto:${profile.email}`}
                aria-label="Send me an email"
                className="text-muted transition-colors hover:text-primary">
                <Mail size={21} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} Munyua. All rights reserved.</p>

          <p>
            Built with{" "}
            <span className="inline-block font-semibold bg-linear-to-r from-cyan-500 via-purple-500 to-yellow-500 bg-clip-text text-transparent">
              Vite
            </span>{" "}
            + <span className="text-cyan-600 font-semibold">React-Ts</span> +{" "}
            <span className="text-cyan-400 font-semibold">Tailwind CSS</span>
          </p>

          <p className="text-sm text-muted">
            Inspired by{" "}
            <a
              href="https://www.gdm-pixel.com/en/articles/tutorials/developer-portfolio-react-vite-tailwind-stand-out/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-4 hover:underline">
              GDM-Pixel's article on building standout developer portfolios
            </a>
            .
          </p>
        </div>
      </Container>
    </footer>
  );
}
