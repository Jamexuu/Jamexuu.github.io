import { personalInfo } from "../data/portfolioData";
import { UpArrowIcon } from "./SocialIcons";

export default function Footer() {
  const scrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <footer className="py-8 sm:py-10 text-ink-muted text-xs border-t border-rule flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 min-w-0">
        <img
          src="/gitofjames_logo.svg"
          alt=""
          aria-hidden="true"
          width={20}
          height={20}
          className="w-5 h-5 object-contain shrink-0"
        />
        <span className="font-semibold text-ink tracking-tight">
          {personalInfo.name}
        </span>
        <span aria-hidden="true" className="text-rule hidden min-[380px]:inline">/</span>
        <span className="font-mono whitespace-nowrap">2021 - Present</span>
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        className="inline-flex items-center gap-1.5 min-h-11 px-3 -ml-3 sm:ml-0 rounded font-mono text-xs text-ink-secondary hover:text-accent hover:bg-subtle active:bg-subtle transition-colors shrink-0"
      >
        <span>Back to top</span>
        <UpArrowIcon className="w-3.5 h-3.5 shrink-0" />
      </button>
    </footer>
  );
}
