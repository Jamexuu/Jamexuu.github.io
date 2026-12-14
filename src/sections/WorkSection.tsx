import SectionHeader from "../components/SectionHeader";
import ProjectItem from "../components/ProjectItem";
import { ExternalArrowIcon } from "../components/SocialIcons";
import { projects } from "../data/portfolioData";

export default function WorkSection() {
  return (
    <section id="work" className="scroll-mt-16 sm:scroll-mt-20 py-14 sm:py-18 lg:py-22 border-b border-rule">
      <SectionHeader
        label="Selected work"
        title="Academic & personal software projects"
        description="Personal builds, coursework systems, and team collaborations centered on relational data modeling, backend APIs, and everyday usability."
      />

      <div>
        {projects.map((project, index) => (
          <ProjectItem
            key={project.id}
            project={project}
            featured={index === 0}
            isLast={index === projects.length - 1}
          />
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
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
