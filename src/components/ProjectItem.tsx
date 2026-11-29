import type { Project } from "../types/portfolio";
import { GithubIcon, ExternalArrowIcon } from "./SocialIcons";

interface ProjectItemProps {
  project: Project;
  featured?: boolean;
  isLast?: boolean;
}

export default function ProjectItem({
  project,
  featured = false,
  isLast = false,
}: ProjectItemProps) {
  const contributions = project.contributions || project.highlights || [];

  const getLiveLabel = (url: string) => {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return "Live site";
    }
  };

  if (featured) {
    return (
      <article className="border border-rule bg-surface rounded-md p-5 sm:p-7 lg:p-8 mb-10 sm:mb-12">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 pb-4 mb-5 border-b border-rule font-mono text-xs text-ink-muted">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="text-accent font-medium">Project {project.number}</span>
            <span aria-hidden="true" className="text-rule">/</span>
            <span className="text-ink-secondary">{project.category}</span>
          </div>
          <span className="whitespace-nowrap">{project.period}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-5 min-w-0">
            <div>
              <h3 className="text-2xl sm:text-[1.75rem] font-semibold text-ink tracking-tight leading-snug">
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-ink-muted">
                Role: <span className="text-ink">{project.role}</span>
              </p>
            </div>

            <p className="text-ink-secondary text-sm sm:text-[15px] leading-relaxed">
              {project.description}
            </p>

            <div>
              <h4 className="font-mono text-xs text-ink-muted mb-2">Stack</h4>
              <p className="font-mono text-xs text-ink-secondary leading-relaxed">
                {project.techStack.join(" · ")}
              </p>
            </div>

            {(project.liveUrl || project.githubUrl) && (
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-11 px-3.5 py-2 rounded bg-accent hover:bg-accent-hover active:opacity-90 text-accent-ink text-xs font-mono font-medium whitespace-nowrap transition-colors"
                  >
                    <span>{getLiveLabel(project.liveUrl)}</span>
                    <ExternalArrowIcon className="w-3.5 h-3.5 shrink-0" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-11 px-3.5 py-2 rounded border border-control-border bg-paper hover:bg-subtle active:bg-subtle text-ink text-xs font-mono font-medium whitespace-nowrap transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>Repository</span>
                    <ExternalArrowIcon className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-7 lg:border-l lg:border-rule lg:pl-8 min-w-0">
            <h4 className="font-mono text-xs text-ink-muted mb-3">
              Contributions & architecture
            </h4>
            <ul className="divide-y divide-rule">
              {contributions.map((item, idx) => (
                <li
                  key={idx}
                  className="py-3 first:pt-0 last:pb-0 text-sm text-ink-secondary leading-relaxed flex gap-3"
                >
                  <span aria-hidden="true" className="font-mono text-xs text-ink-muted pt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start ${
        !isLast ? "border-b border-rule pb-9 mb-9 sm:pb-11 sm:mb-11" : "pb-2"
      }`}
    >
      <div className="lg:col-span-4 space-y-2 min-w-0">
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <span className="text-accent font-medium">Project {project.number}</span>
          <span aria-hidden="true" className="text-rule">/</span>
          <span>{project.period}</span>
        </div>

        <h3 className="text-xl sm:text-2xl font-semibold text-ink tracking-tight leading-snug">
          {project.title}
        </h3>

        <p className="text-xs text-ink-muted font-mono">
          {project.category}
        </p>

        <p className="text-xs text-ink-secondary pt-1">
          Role: <span className="text-ink font-medium">{project.role}</span>
        </p>

        {(project.liveUrl || project.githubUrl) && (
          <div className="flex flex-wrap items-center gap-2.5 pt-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 min-h-11 px-3.5 rounded bg-accent hover:bg-accent-hover active:opacity-90 text-accent-ink text-xs font-mono font-medium transition-colors"
              >
                <span>{getLiveLabel(project.liveUrl)}</span>
                <ExternalArrowIcon className="w-3.5 h-3.5 shrink-0" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 min-h-11 px-3.5 rounded border border-control-border bg-surface hover:bg-subtle active:bg-subtle text-ink text-xs font-mono font-medium transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5 shrink-0" />
                <span>Repository</span>
                <ExternalArrowIcon className="w-3.5 h-3.5 text-ink-muted shrink-0" />
              </a>
            )}
          </div>
        )}
      </div>

      <div className="lg:col-span-8 space-y-4 min-w-0">
        <p className="text-ink-secondary text-sm sm:text-[15px] leading-relaxed">
          {project.description}
        </p>

        <ul className="space-y-2 list-disc pl-5 text-sm text-ink-secondary leading-relaxed marker:text-ink-muted">
          {contributions.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>

        <p className="font-mono text-xs text-ink-muted pt-1">
          {project.techStack.join(" · ")}
        </p>
      </div>
    </article>
  );
}
