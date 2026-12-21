import type { SiteConfig } from '../config/types';
import { AssetImage } from './AssetImage';

interface CaseStudiesProps {
  config: SiteConfig;
}

export function CaseStudies({ config }: CaseStudiesProps) {
  const { caseStudies, ui } = config;

  return (
    <section id="work" className="section-pad scroll-mt-20 border-t border-border bg-surface">
      <div className="shell">
        <div className="reveal grid gap-5 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <p className="eyebrow">{caseStudies.label}</p>
            <h2 className="display-title mt-4 text-[clamp(2.5rem,6vw,4.75rem)]">
              {caseStudies.heading}{' '}
              <span className="accent-italic text-accent">{caseStudies.italicWord}</span>
            </h2>
          </div>
          <p className="max-w-lg text-pretty text-base leading-relaxed text-muted lg:justify-self-end sm:text-lg">
            {caseStudies.intro}
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:mt-16 lg:grid-cols-3">
          {caseStudies.items.map((project) => (
            <article
              key={project.id}
              className="reveal surface-card group flex flex-col overflow-hidden transition-transform duration-500 ease-editorial hover:-translate-y-1 hover-accent-border"
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-warm-deep">
                <AssetImage
                  image={project.image}
                  note={ui.imageFallbackNote}
                  className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                />
                {project.isPlaceholder ? (
                  <span className="absolute left-4 top-4 rounded-full border border-border bg-bg px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-text">
                    {ui.sampleLabel}
                  </span>
                ) : null}
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="eyebrow">{project.label}</p>
                <h3 className="mt-3 font-display text-[1.65rem] font-bold leading-[1] tracking-[-0.035em] text-text">
                  {project.title}
                </h3>
                <p className="mt-3 text-pretty text-[0.95rem] leading-relaxed text-muted">
                  {project.summary}
                </p>

                <dl className="mt-6 grid grid-cols-3 gap-2 border-t border-border pt-4">
                  {project.meta.map((item) => (
                    <div key={item.label}>
                      <dt className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">
                        {item.label}
                      </dt>
                      <dd className="mt-1 font-display text-base font-semibold tracking-[-0.02em] text-text">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-border px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
