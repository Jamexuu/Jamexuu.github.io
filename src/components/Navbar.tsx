import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import { Menu, X, Sun, Moon } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import { ExternalArrowIcon } from "./SocialIcons";
import Tooltip from "./Tooltip";

interface NavbarProps {
  activeSection?: string;
}

const navLinks = [
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Stack", href: "/#stack", id: "stack" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export default function Navbar({ activeSection = "" }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== "undefined" && document.documentElement.classList.contains("dark")
  );
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("portfolio-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage failures in restricted browsing contexts.
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-200 ${
        scrolled
          ? "bg-paper/95 backdrop-blur-sm border-rule"
          : "bg-paper border-rule/70"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded focus:bg-accent focus:text-accent-ink focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="inline-flex items-center gap-2.5 min-h-11 py-1 text-ink hover:text-accent active:opacity-80 transition-colors min-w-0"
        >
          <img
            src="/gitofjames_logo.svg"
            alt=""
            aria-hidden="true"
            width={28}
            height={28}
            className="w-7 h-7 object-contain shrink-0"
          />
          <span className="font-semibold text-sm tracking-tight shrink-0">
            {personalInfo.preferredName}
          </span>
          <span className="hidden sm:inline font-mono text-xs text-ink-muted truncate">
            / {personalInfo.role.toLowerCase()}
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1 shrink-0">
          <nav aria-label="Primary" className="flex items-center gap-1 text-sm">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative inline-flex items-center min-h-11 px-3 font-medium transition-colors active:opacity-80 ${
                    isActive
                      ? "text-ink"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2 left-3 right-3 h-0.5 bg-accent"
                    />
                  )}
                </Link>
              );
            })}

            <span aria-hidden="true" className="h-4 w-px bg-rule mx-1.5" />

            <Tooltip content="github.com/Jamexuu" side="bottom" mono>
              <a
                href="https://github.com/Jamexuu"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 min-h-11 px-3 text-ink-secondary hover:text-accent active:opacity-80 font-medium transition-colors"
              >
                <span>GitHub</span>
                <ExternalArrowIcon className="w-3.5 h-3.5 text-ink-muted group-hover:text-accent transition-colors shrink-0" />
              </a>
            </Tooltip>
          </nav>

          <Tooltip
            content={isDark ? "Switch to light mode" : "Switch to dark mode"}
            side="bottom"
          >
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={isDark}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="ml-1 inline-flex items-center gap-1.5 min-h-11 px-3 rounded border border-control-border bg-surface hover:bg-subtle active:bg-subtle text-ink text-xs font-mono transition-colors"
            >
              {isDark ? (
                <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Moon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{isDark ? "Light" : "Dark"}</span>
            </button>
          </Tooltip>
        </div>

        <div className="flex md:hidden items-center gap-2 shrink-0">
          <Tooltip
            content={isDark ? "Switch to light mode" : "Switch to dark mode"}
            side="bottom"
          >
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={isDark}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex items-center justify-center min-h-11 min-w-11 px-2.5 rounded border border-control-border bg-surface hover:bg-subtle active:bg-subtle text-ink transition-colors"
            >
              {isDark ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </Tooltip>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            className="inline-flex items-center gap-1.5 min-h-11 px-3 rounded border border-control-border bg-surface hover:bg-subtle active:bg-subtle text-ink text-xs font-mono transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="md:hidden border-t border-rule bg-paper px-4 sm:px-6 py-3"
        >
          <div className="flex flex-col gap-1.5 text-sm">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between min-h-11 px-3 rounded font-medium transition-colors active:bg-subtle ${
                    isActive
                      ? "bg-subtle text-ink border-l-2 border-accent"
                      : "text-ink-secondary hover:bg-subtle hover:text-ink"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="font-mono text-xs text-accent">Current</span>
                  )}
                </Link>
              );
            })}

            <div className="my-1 border-t border-rule" />

            <a
              href="https://github.com/Jamexuu"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between min-h-11 px-3 rounded text-ink hover:bg-subtle active:bg-subtle font-medium transition-colors"
            >
              <span>GitHub profile</span>
              <ExternalArrowIcon className="w-3.5 h-3.5 text-accent shrink-0" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
