import SectionHeader from "../components/SectionHeader";
import Tooltip from "../components/Tooltip";
import { techStackData } from "../data/portfolioData";

export default function StackSection() {
  return (
    <section id="stack" className="scroll-mt-16 sm:scroll-mt-20 py-9 sm:py-11 lg:py-14">
      <SectionHeader
        label="Engineering stack"
        title="Languages, frameworks & tooling"
        align="stacked"
      />

      <div className="divide-y divide-rule border-y border-rule">
        {techStackData.map((category) => (
          <div
            key={category.title}
            className="py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
          >
            <h3 className="md:col-span-4 text-sm font-medium text-ink-secondary tracking-tight">
              <Tooltip content={category.description} side="top" maxWidth={280}>
                <span
                  tabIndex={0}
                  className="inline-block rounded-sm underline decoration-rule decoration-dotted underline-offset-4 hover:decoration-control-border transition-colors"
                >
                  {category.title}
                </span>
              </Tooltip>
            </h3>

            <ul className="md:col-span-8 flex flex-wrap gap-2">
              {category.technologies.map((tech) => (
                <Tooltip key={tech.name} content={tech.note} side="top" maxWidth={260}>
                  <li
                    tabIndex={tech.note ? 0 : undefined}
                    className="px-3 py-1.5 rounded border border-rule bg-surface font-mono text-xs sm:text-sm text-ink transition-colors hover:border-control-border hover:bg-subtle/60"
                  >
                    {tech.name}
                  </li>
                </Tooltip>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
