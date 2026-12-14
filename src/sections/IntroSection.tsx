import { personalInfo } from "../data/portfolioData";
import profilePic from "../assets/2_Mercado_JamesFrancis_Pic 2.png";

export default function IntroSection() {
  return (
    <section className="pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 border-b border-rule">
      <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-[auto_1fr] gap-y-6 md:gap-x-10 lg:gap-x-12 items-start">
        <div className="md:col-start-1 md:col-end-8 lg:col-end-9 md:row-start-1 space-y-2 min-w-0">
          <h1 className="text-[clamp(2rem,4.5vw,3.25rem)] font-semibold text-ink tracking-tight leading-[1.12]">
            Hi, I'm {personalInfo.preferredName}.
          </h1>
          <p className="text-[clamp(1.125rem,2.2vw,1.625rem)] font-normal text-ink-secondary tracking-tight">
            {personalInfo.role}
          </p>
        </div>

        <figure className="md:col-start-8 lg:col-start-9 md:col-end-13 md:row-start-1 md:row-end-3 w-full max-w-[260px] sm:max-w-[280px] md:max-w-none mx-auto md:mx-0 md:justify-self-end border border-rule bg-surface p-2.5 rounded-md">
          <div className="aspect-[24/25] w-full overflow-hidden rounded-sm bg-subtle">
            <img
              src={profilePic}
              alt={`Portrait of ${personalInfo.name}`}
              width={384}
              height={400}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="mt-2.5 px-1 flex items-center justify-between gap-2 font-mono text-xs text-ink-muted">
            <span className="text-ink font-medium truncate">{personalInfo.name}</span>
            <span className="shrink-0">PH</span>
          </figcaption>
        </figure>

        <div className="md:col-start-1 md:col-end-8 lg:col-end-9 md:row-start-2 flex flex-col gap-6 min-w-0">
          <p className="text-ink-secondary text-base sm:text-lg max-w-xl leading-relaxed">
            {personalInfo.headline}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3.5 border-y border-rule font-mono text-xs text-ink-secondary">
            <span className="inline-flex items-center gap-2 text-ink">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
              <span>{personalInfo.status}</span>
            </span>
            <span aria-hidden="true" className="text-rule">/</span>
            <span>
              {personalInfo.location} ({personalInfo.timezone})
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <a
              href="#work"
              className="inline-flex items-center justify-center min-h-11 px-5 py-2.5 rounded bg-accent hover:bg-accent-hover active:opacity-90 text-accent-ink text-sm font-medium transition-colors"
            >
              View selected projects
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center min-h-11 px-5 py-2.5 rounded border border-control-border bg-surface hover:bg-subtle active:bg-subtle text-ink text-sm font-medium transition-colors"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
