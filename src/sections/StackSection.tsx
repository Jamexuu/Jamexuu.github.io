import SectionHeader from "../components/SectionHeader";
import { techStackData } from "../data/portfolioData";

export default function StackSection() {
  return (
    <section id="stack" className="scroll-mt-16 sm:scroll-mt-20 py-14 sm:py-18 lg:py-22 border-b border-rule">
      <SectionHeader
        label="Engineering stack"
        title="Languages, frameworks & tooling"
        description="Tools used across backend services, client interfaces, and local development environments."
        align="stacked"
      />

      <div className="divide-y divide-rule border-y border-rule">
        {techStackData.map((category) => (
          <div
            key={category.title}
            className="py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
          >
            <div className="lg:col-span-4 space-y-2 min-w-0">
              <h3 className="text-lg font-semibold text-ink tracking-tight">
                {category.title}
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {category.description}
              </p>
            </div>

            <dl className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 min-w-0">
              {category.technologies.map((tech) => (
                <div key={tech.name} className="min-w-0">
                  <dt className="font-mono text-sm font-medium text-ink">
                    {tech.name}
                  </dt>
                  {tech.note && (
                    <dd className="text-xs sm:text-sm text-ink-secondary mt-1 leading-relaxed">
                      {tech.note}
                    </dd>
                  )}
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
