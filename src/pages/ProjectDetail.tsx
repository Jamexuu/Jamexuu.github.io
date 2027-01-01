import { useEffect } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { GithubIcon, ExternalArrowIcon } from "../components/SocialIcons";
import Tooltip from "../components/Tooltip";
import { getTechNote, projects } from "../data/portfolioData";

function getLiveLabel(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "Live site";
  }
}

function getRepoLabel(url: string) {
  try {
    const parsed = new URL(url);
    return `${parsed.hostname.replace(/^www\./, "")}${parsed.pathname.replace(/\/$/, "")}`;
  } catch {
    return "View source on GitHub";
  }
}

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const projectIndex = projects.findIndex((p) => p.id === id);
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined;

  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : undefined;
  const nextProject =
    projectIndex >= 0 && projectIndex < projects.length - 1
      ? projects[projectIndex + 1]
      : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  useEffect(() => {
    const defaultTitle = "James Francis Mercado | Student Software Engineer";
    document.title = project
      ? `${project.title} | James Francis Mercado`
      : `Project Not Found | James Francis Mercado`;
    return () => {
      document.title = defaultTitle;
    };
  }, [project]);

  if (!project) {
    return (
      <div className="min-h-screen">
        <Navbar activeSection="projects" />
        <main id="main-content" tabIndex={-1} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <section className="pt-26 pb-16 sm:pt-32 sm:pb-20 space-y-6">
            <p className="font-mono text-xs text-accent">404</p>
            <h1 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
              Project not found
            </h1>
            <p className="text-ink-secondary text-sm sm:text-base max-w-md leading-relaxed">
              The project you're looking for doesn't exist or may have been moved.
            </p>
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 min-h-11 px-4 rounded border border-control-border bg-surface hover:bg-subtle text-ink text-sm font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Back to projects</span>
            </Link>
          </section>
          <Footer />
        </main>
      </div>
    );
  }

  const contributions = project.contributions || project.highlights || [];

  return (
    <div id="top" className="min-h-screen">
      <Navbar activeSection="projects" />

      <main id="main-content" tabIndex={-1} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="pt-22 pb-10 sm:pt-26 sm:pb-14 lg:pt-28">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 min-h-11 -ml-2 px-2 rounded font-mono text-xs text-ink-muted hover:text-accent transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Back to projects</span>
          </Link>

          <header className="space-y-5 pb-8 sm:pb-10">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-ink-muted">
              <span className="text-accent font-medium">{project.category}</span>
              <span aria-hidden="true" className="text-rule">/</span>
              <span>{project.period}</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-[clamp(2rem,4.5vw,3rem)] font-semibold text-ink tracking-tight leading-[1.12]">
                {project.title}
              </h1>
              <p className="font-mono text-xs sm:text-sm text-ink-muted">
                Role: <span className="text-ink">{project.role}</span>
              </p>
            </div>

            <p className="text-ink-secondary text-base sm:text-lg max-w-2xl leading-relaxed">
              {project.description}
            </p>

            {(project.liveUrl || project.githubUrl) && (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {project.liveUrl && (
                  <Tooltip content={project.liveUrl} side="top" mono maxWidth={320}>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-11 px-4 rounded bg-accent hover:bg-accent-hover active:opacity-90 text-accent-ink text-xs font-mono font-medium whitespace-nowrap transition-colors"
                    >
                      <span>{getLiveLabel(project.liveUrl)}</span>
                      <ExternalArrowIcon className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </Tooltip>
                )}
                {project.githubUrl && (
                  <Tooltip content={getRepoLabel(project.githubUrl)} side="top" mono maxWidth={320}>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-11 px-4 rounded border border-control-border bg-surface hover:bg-subtle active:bg-subtle text-ink text-xs font-mono font-medium whitespace-nowrap transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>Repository</span>
                      <ExternalArrowIcon className="w-3.5 h-3.5 text-ink-muted shrink-0" />
                    </a>
                  </Tooltip>
                )}
              </div>
            )}
          </header>

          <div className="divide-y divide-rule border-y border-rule">
            {contributions.length > 0 && (
              <section className="py-7 sm:py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
                <h2 className="md:col-span-4 text-sm font-medium text-ink-secondary tracking-tight">
                  Contributions & architecture
                </h2>
                <ul className="md:col-span-8 divide-y divide-rule">
                  {contributions.map((item, idx) => (
                    <li
                      key={idx}
                      className="py-3.5 first:pt-0 last:pb-0 text-sm sm:text-[15px] text-ink-secondary leading-relaxed flex gap-3.5"
                    >
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-ink-muted pt-0.5 shrink-0"
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="py-7 sm:py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline">
              <h2 className="md:col-span-4 text-sm font-medium text-ink-secondary tracking-tight">
                Stack
              </h2>
              <ul className="md:col-span-8 flex flex-wrap gap-2">
                {project.techStack.map((tech) => {
                  const note = getTechNote(tech);
                  return (
                    <Tooltip key={tech} content={note} side="top" maxWidth={260}>
                      <li
                        tabIndex={note ? 0 : undefined}
                        className="px-3 py-1.5 rounded border border-rule bg-surface font-mono text-xs sm:text-sm text-ink transition-colors hover:border-control-border hover:bg-subtle/60"
                      >
                        {tech}
                      </li>
                    </Tooltip>
                  );
                })}
              </ul>
            </section>
          </div>

          <nav
            aria-label="Project navigation"
            className="mt-8 grid grid-cols-2 gap-3 sm:gap-4"
          >
            <div className="min-w-0">
              {previousProject && (
                <Link
                  to={`/projects/${previousProject.id}`}
                  className="group flex flex-col gap-1 p-3.5 sm:p-4 rounded-md border border-rule bg-surface hover:bg-subtle/60 transition-colors h-full"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                    <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Previous</span>
                  </span>
                  <Tooltip content={previousProject.title} side="top" onlyWhenTruncated>
                    <span className="text-sm sm:text-base font-semibold text-ink group-hover:text-accent transition-colors truncate">
                      {previousProject.title}
                    </span>
                  </Tooltip>
                </Link>
              )}
            </div>

            <div className="min-w-0">
              {nextProject && (
                <Link
                  to={`/projects/${nextProject.id}`}
                  className="group flex flex-col items-end text-right gap-1 p-3.5 sm:p-4 rounded-md border border-rule bg-surface hover:bg-subtle/60 transition-colors h-full"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </span>
                  <Tooltip content={nextProject.title} side="top" onlyWhenTruncated>
                    <span className="text-sm sm:text-base font-semibold text-ink group-hover:text-accent transition-colors truncate max-w-full">
                      {nextProject.title}
                    </span>
                  </Tooltip>
                </Link>
              )}
            </div>
          </nav>
        </article>

        <Footer />
      </main>
    </div>
  );
}
