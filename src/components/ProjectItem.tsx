import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../types/portfolio";
import Tooltip from "./Tooltip";

interface ProjectItemProps {
  project: Project;
}

export default function ProjectItem({ project }: ProjectItemProps) {
  const hiddenTech = project.techStack.slice(4);
  return (
    <Link
      to={`/projects/${project.id}`}
      className="group relative snap-start shrink-0 w-[84vw] sm:w-[370px] lg:w-[410px] flex flex-col justify-between overflow-hidden rounded-lg border border-rule bg-surface p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-control-border hover:shadow-[0_12px_30px_-16px_rgba(0,0,0,0.18)]"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
      />

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-ink-muted">
          <span className="inline-flex items-center gap-2 min-w-0">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-accent/80 shrink-0"
            />
            <Tooltip content={project.category} side="top" onlyWhenTruncated>
              <span className="truncate text-ink-secondary">{project.category}</span>
            </Tooltip>
          </span>
          <span className="shrink-0">{project.period}</span>
        </div>

        <div className="space-y-1">
          <h3 className="text-xl sm:text-[1.375rem] font-semibold text-ink group-hover:text-accent tracking-tight leading-snug transition-colors">
            {project.title}
          </h3>
          <p className="font-mono text-xs text-ink-muted">
            {project.role}
          </p>
        </div>

        <p className="text-sm text-ink-secondary leading-relaxed line-clamp-3">
          {project.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-rule space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded bg-subtle font-mono text-[11px] text-ink-secondary"
            >
              {tech}
            </span>
          ))}
          {hiddenTech.length > 0 && (
            <Tooltip content={hiddenTech.join(" · ")} side="top" mono maxWidth={280}>
              <span className="px-2 py-0.5 rounded bg-subtle font-mono text-[11px] text-ink-muted hover:text-ink transition-colors">
                +{hiddenTech.length}
              </span>
            </Tooltip>
          )}
        </div>

        <div className="flex items-center justify-between font-mono text-xs">
          <span className="text-ink-muted group-hover:text-ink transition-colors">
            View project
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="w-4 h-4 text-ink-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
          />
        </div>
      </div>
    </Link>
  );
}
