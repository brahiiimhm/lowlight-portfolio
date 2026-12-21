import type { SiteConfig } from '../config/types';
import { AssetImage } from './AssetImage';

interface AboutProps {
  config: SiteConfig;
}

export function About({ config }: AboutProps) {
  const { about, ui } = config;

  return (
    <section id="about" className="section-pad scroll-mt-20 border-t border-border bg-surface">
      <div className="shell grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <figure className="reveal relative order-2 mx-auto w-full max-w-[24rem] lg:order-1 lg:max-w-none">
          <div className="overflow-hidden rounded-[1.5rem] border border-border bg-warm-deep">
            <div className="aspect-[4/5] w-full">
              <AssetImage
                image={about.image}
                note={ui.imageFallbackNote}
                className="h-full w-full object-cover object-[center_34%]"
              />
            </div>
          </div>
          <figcaption className="mt-4 flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            {about.image.alt}
          </figcaption>
        </figure>

        <div className="reveal order-1 lg:order-2">
          <p className="eyebrow">{about.label}</p>
          <h2 className="display-title mt-4 text-balance text-[clamp(2.5rem,5.6vw,4.5rem)]">
            {about.titleLead}{' '}
            <span className="accent-italic text-accent">{about.titleAccent}</span> {about.titleTail}
          </h2>

          <blockquote className="relative mt-7 max-w-2xl pl-5 sm:pl-6">
            <p className="font-accent text-[1.45rem] font-semibold italic leading-[1.16] tracking-[-0.02em] text-text sm:text-[1.8rem]">
              <span aria-hidden="true" className="hanging-quote">
                {ui.openingQuote}
              </span>
              {about.pullQuote}
            </p>
          </blockquote>

          <div className="mt-7 space-y-4">
            {about.body.map((paragraph) => (
              <p key={paragraph} className="max-w-2xl text-pretty text-[1.02rem] leading-relaxed text-muted sm:text-lg">
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="mt-9 grid gap-4 sm:grid-cols-[10rem_1fr] sm:gap-x-4 sm:gap-y-3">
            {about.facts.map((fact) => (
              <div key={fact.label} className="contents">
                <dt className="eyebrow">{fact.label}</dt>
                <dd className="font-body text-[0.98rem] font-medium leading-snug text-text">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
