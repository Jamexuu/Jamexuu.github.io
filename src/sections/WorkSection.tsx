import { useRef, useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import ProjectItem from "../components/ProjectItem";
import Tooltip from "../components/Tooltip";
import { ExternalArrowIcon } from "../components/SocialIcons";
import { projects } from "../data/portfolioData";

export default function WorkSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < maxScroll - 4);

    if (maxScroll <= 0) {
      setActiveIndex(0);
      return;
    }

    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 20 : 380;
    const nextIndex = Math.min(
      projects.length - 1,
      Math.max(0, Math.round(el.scrollLeft / step))
    );
    setActiveIndex(nextIndex);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = trackRef.current;
    if (!el) return;

    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(el);
    return () => resizeObserver.disconnect();
  }, [updateScrollState]);

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.min(projects.length - 1, Math.max(0, index));
    const card = el.children[clamped] as HTMLElement | undefined;
    if (!card) return;
    el.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
  };

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 20 : 380;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section id="projects" className="scroll-mt-16 sm:scroll-mt-20 py-9 sm:py-11 lg:py-14">
      <SectionHeader
        label="Projects"
        title="Academic & personal software projects"
        align="stacked"
      />

      <div className="relative">
        <Tooltip content="Previous project" side="top" disabled={!canScrollLeft}>
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canScrollLeft}
            aria-label="Previous projects"
            className="hidden sm:inline-flex items-center justify-center absolute -left-4 lg:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-rule bg-surface/95 backdrop-blur-sm text-ink shadow-sm hover:border-control-border hover:bg-subtle disabled:opacity-0 disabled:pointer-events-none transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>
        </Tooltip>

        <Tooltip content="Next project" side="top" disabled={!canScrollRight}>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canScrollRight}
            aria-label="Next projects"
            className="hidden sm:inline-flex items-center justify-center absolute -right-4 lg:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-rule bg-surface/95 backdrop-blur-sm text-ink shadow-sm hover:border-control-border hover:bg-subtle disabled:opacity-0 disabled:pointer-events-none transition-all duration-200"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </Tooltip>

        <div
          aria-hidden="true"
          className={`pointer-events-none hidden sm:block absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-paper to-transparent transition-opacity duration-200 ${
            canScrollLeft ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none hidden sm:block absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-paper to-transparent transition-opacity duration-200 ${
            canScrollRight ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          ref={trackRef}
          onScroll={updateScrollState}
          role="region"
          aria-label="Projects carousel"
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pt-1 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((project) => (
            <ProjectItem key={project.id} project={project} />
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Select project slide">
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <Tooltip
                key={project.id}
                content={`${project.number} · ${project.title}`}
                side="top"
                mono
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to ${project.title}`}
                  onClick={() => scrollToIndex(index)}
                  className="py-2 px-0.5 group"
                >
                  <span
                    className={`block h-1 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-7 bg-accent"
                        : "w-2.5 bg-rule group-hover:bg-ink-muted"
                    }`}
                  />
                </button>
              </Tooltip>
            );
          })}
        </div>

        <span className="font-mono text-xs text-ink-muted tabular-nums">
          {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-6 pt-5 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
        <p className="text-ink-secondary">
          Additional coursework repositories, scripts, and prototypes live on GitHub.
        </p>
        <a
          href="https://github.com/Jamexuu?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 min-h-11 px-3 -ml-3 sm:ml-0 rounded font-mono text-xs font-medium text-accent hover:bg-subtle active:bg-subtle underline underline-offset-4 transition-colors shrink-0 self-start sm:self-auto"
        >
          <span>All GitHub repositories</span>
          <ExternalArrowIcon className="w-3.5 h-3.5 shrink-0" />
        </a>
      </div>
    </section>
  );
}
