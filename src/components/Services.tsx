import type { SiteConfig } from '../config/types';

interface ServicesProps {
  config: SiteConfig;
}

export function Services({ config }: ServicesProps) {
  const { services } = config;

  return (
    <section id="services" className="section-pad scroll-mt-20">
      <div className="shell">
        <div className="reveal grid gap-5 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <h2 className="display-title text-balance text-[clamp(2.5rem,6vw,4.75rem)]">
            {services.heading}
          </h2>
          <p className="max-w-lg text-pretty text-base leading-relaxed text-muted lg:justify-self-end sm:text-lg">
            {services.intro}
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:mt-16 sm:gap-5 md:grid-cols-2">
          {services.items.map((service) => (
            <article
              key={service.id}
              className="reveal surface-card group flex flex-col p-6 transition-colors duration-300 hover-accent-border sm:p-8"
            >
              <div>
                <span className="font-mono text-sm tracking-[0.08em] text-accent">{service.label}</span>
              </div>

              <h3 className="mt-5 font-display text-[1.75rem] font-bold leading-[0.98] tracking-[-0.035em] text-text sm:text-[2.1rem]">
                {service.title}
              </h3>
              <p className="mt-3 max-w-xl text-pretty text-[0.98rem] leading-relaxed text-muted">
                {service.summary}
              </p>

              <ul className="mt-6 space-y-2.5">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.95rem] leading-snug text-text">
                    <span aria-hidden="true" className="mt-[0.5rem] size-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-7 pt-1 text-[0.95rem] font-medium leading-snug text-text">
                {service.outcome}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
