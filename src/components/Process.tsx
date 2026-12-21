import type { SiteConfig } from '../config/types';

interface ProcessProps {
  config: SiteConfig;
}

export function Process({ config }: ProcessProps) {
  const { process } = config;

  return (
    <section id="process" className="section-pad scroll-mt-20">
      <div className="shell">
        <div className="reveal grid gap-5 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <p className="eyebrow">{process.label}</p>
            <h2 className="display-title mt-4 text-[clamp(2.5rem,6vw,4.75rem)]">
              {process.heading}{' '}
              <span className="accent-italic text-accent">{process.italicWord}</span>
            </h2>
          </div>
          <p className="max-w-lg text-pretty text-base leading-relaxed text-muted lg:justify-self-end sm:text-lg">
            {process.intro}
          </p>
        </div>

        <ol className="mt-12 grid gap-x-12 gap-y-10 sm:mt-16 md:grid-cols-2">
          {process.steps.map((step) => (
            <li key={step.id} className="reveal group pt-1">
              <div className="flex items-start gap-5">
                <span className="font-display text-[clamp(2.6rem,5vw,4rem)] font-bold leading-[0.8] tracking-[-0.06em] text-accent">
                  {step.id}
                </span>
                <div className="pt-1">
                  <h3 className="font-display text-[1.6rem] font-bold leading-[1] tracking-[-0.035em] text-text sm:text-[1.9rem]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-md text-pretty text-[0.98rem] leading-relaxed text-muted">
                    {step.summary}
                  </p>
                  <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm">
                    <span className="h-1.5 w-1.5 shrink-0 translate-y-[-1px] rounded-full bg-accent" aria-hidden="true" />
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted">
                      {step.output}
                    </span>
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
