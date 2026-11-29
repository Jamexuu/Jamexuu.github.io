interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  align?: "split" | "stacked";
  className?: string;
}

export default function SectionHeader({
  label,
  title,
  description,
  align = "split",
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`mb-8 sm:mb-10 lg:mb-12 ${className}`}>
      <p className="mb-2.5 font-mono text-xs font-medium text-accent">
        {label}
      </p>

      {align === "stacked" ? (
        <div className="max-w-2xl space-y-2.5">
          <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] font-semibold text-ink tracking-tight leading-snug">
            {title}
          </h2>
          {description && (
            <p className="text-ink-secondary text-sm sm:text-base leading-relaxed">
              {description}
            </p>
          )}
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 lg:gap-10 pb-5 border-b border-rule">
          <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] font-semibold text-ink tracking-tight leading-snug">
            {title}
          </h2>
          {description && (
            <p className="text-ink-secondary text-sm max-w-md leading-relaxed">
              {description}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
