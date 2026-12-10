import { ArrowRight, Download, MapPin } from "lucide-react";

import Badge from "../components/ui/Badge";
import Container from "../components/ui/Container";
import { profile } from "../data/profile";
import ButtonLink from "../components/ui/ButtonLink";
import SocialLinks from "../components/SocialLinks";

function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden scroll-mt-24 py-20 sm:28 lg:36">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 -z-10 size-125 rounded-full bg-primary/10 blur-[120px]"
      />

      <Container size="wide">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          {/* LEFT COLUMN */}
          <div>
            <Badge variant="primary">{profile.role}</Badge>

            <h1 className="mt-7 font-display text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
              Hello, I'm
              <span className="block mt-2 text-primary">{profile.name}</span>
            </h1>

            <h2 className="mt-6 max-w-xl font-display text-2xl font-semibold leading-relaxed text-foreground sm:text-3xl">
              {profile.tagline}
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-muted sm:text-lg">
              {profile.bio}
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-muted">
              <MapPin size={16} className="text-primary" />
              <span>{profile.location}</span>
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href="#projects" size="lg" className="group">
                View Projects
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </ButtonLink>

              <ButtonLink
                href={`mailto:${profile.email}`}
                variant="secondary"
                size="lg">
                Let's Talk
              </ButtonLink>

              {profile.resumeUrl && (
                <ButtonLink href={profile.resumeUrl} variant="ghost" size="lg">
                  <Download />
                  Résumé
                </ButtonLink>
              )}
            </div>

            <div className="mt-12">
              <p className="mb-4 text-xs font-semibold uppercase text-muted tracking-[0.2em]">
                Find me
              </p>
              <SocialLinks />
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative mx-auto w-full max-w-md">
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-4xl bg-primary/10 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-surface p-6 shadow-card sm:p-8">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                  My Profile
                </span>
                <Badge variant="secondary">Portfolio 2.0</Badge>
              </div>

              <div className="mt-10 flex justify-center">
                {profile.profileImage ?
                  <div className="max-w-62.5 max-h-72.5 rounded-3xl border border-border overflow-hidden">
                    <img
                      src={profile.profileImage}
                      alt={`${profile.name} portrait`}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                : <div className="grid size-50 place-items-center rounded-3xl border border-primary/20 bg-primary/20 font-display text-5xl font-bold text-primary">
                    {profile.initials}
                  </div>
                }
              </div>

              <div className="mt-8 text-center">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  {profile.name}
                </h2>
                <p className="mt-2 text-sm text-muted">{profile.role}</p>
              </div>

              <div className="my-8 h-px bg-border" />

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-surface-raised p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Focus
                  </p>
                  <p className="mt-2 font-semibold">Frontend</p>
                </div>

                <div className="rounded-xl bg-surface-raised p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Stack
                  </p>
                  <p className="mt-2 font-semibold">React + TS</p>
                </div>
              </div>
              <p className="mt-8 text-center text-sm leading-6 text-muted">
                Learning, building and continuously improving
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
