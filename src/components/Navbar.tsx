import { useEffect, useMemo, useState } from "react";
import Container from "./ui/Container";
import { navigationItems } from "../data/navigationItems";
import ThemeToggle from "./ThemeToggle";
import { Menu, X } from "lucide-react";
import { useScrollSpy } from "../hooks/useScrollSpy";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const sectionIds = useMemo(() => navigationItems.map((item) => item.id), []);
  const activeId = useScrollSpy(sectionIds);

  function handleMenuToggle() {
    setIsMenuOpen((prev) => !prev);
  }

  function handleNavClick() {
    setIsMenuOpen(false);
  }

  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <Container
        size="wide"
        className="h-20 flex items-center justify-between gap-4">
        <a
          href="#home"
          aria-label="Portfolio home"
          className="flex shrink-0 items-center gap-3">
          <span className="grid size-10 place-items-center rounded-lg bg-primary font-display font-bold text-primary-foreground">
            Mw.
          </span>

          <span className="font-display text-lg font-bold tracking-tight">
            Munyua<span className="text-primary">.</span>
          </span>
        </a>

        {/* DESKTOP */}
        <nav
          aria-label="Desktop navigation"
          className="hidden items-center gap-1 md:flex">
          {navigationItems.map(({ id, label, href }) => (
            <a
              key={id}
              href={href}
              aria-current={activeId === id ? "location" : undefined}
              className={`rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-raised  ${activeId === id ? "bg-surface-raised text-primary" : "hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"}`}>
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={handleMenuToggle}
            aria-label={`${isMenuOpen ? "Close" : "Open"} navigation menu`}
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            className="grid size-10 place-items-center rounded-lg border border-border
              bg-surface text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:hidden">
            {isMenuOpen ?
              <X size={20} aria-hidden="true" />
            : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>

        <div
          id="mobile-navigation"
          className={`absolute top-20 right-0 border-t border-border rounded-bl-lg bg-surface-raised md:hidden ${isMenuOpen ? "block" : "hidden"}`}>
          <Container size="wide" className="py-4">
            <nav aria-label="Mobile navigation">
              <div className="flex flex-col gap-1">
                {navigationItems.map(({ id, label, href }) => (
                  <a
                    key={id}
                    href={href}
                    aria-current={activeId === id ? "location" : undefined}
                    onClick={handleNavClick}
                    className={`rounded-lg px-4 py-3 text-sm font-medium text-muted transition-colors
                     ${activeId === id ? "bg-surface-raised text-primary" : "hover:bg-surface-raised hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"}`}>
                    {label}
                  </a>
                ))}
              </div>
            </nav>
          </Container>
        </div>
      </Container>
    </header>
  );
}

export default Navbar;
