import type { SiteConfig } from '../config/types';
import { AssetImage } from './AssetImage';

interface HeroProps {
  config: SiteConfig;
}

export function Hero({ config }: HeroProps) {
  const { hero, brand, ui } = config;

  return (
    <section id="top" className="relative flex min-h-svh items-center overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-[-12rem] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,var(--color-warm-deep)_0%,color-mix(in_srgb,var(--color-warm-deep)_55%,transparent)_26%,color-mix(in_srgb,var(--color-warm-deep)_20%,transparent)_50%,transparent_74%)] opacity-70"
      />
      <div className="shell relative grid w-full items-center gap-12 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:pb-24 lg:pt-24">
        <div className="reveal">
          <p className="eyebrow">{hero.eyebrow}</p>

          <h1 className="display-title mt-6 text-balance text-[clamp(3.4rem,10.5vw,8rem)]">
            {hero.titleLead}{' '}
            <span className="accent-italic highlight-out text-accent">{hero.titleAccent}</span>
            {hero.titleTail}
          </h1>

          <p className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={hero.primaryCta.href} className="btn-primary">
              {hero.primaryCta.label}
              <svg aria-hidden="true" viewBox="0 0 16 16" className="arrow-mark size-4" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href={hero.secondaryCta.href} className="btn-secondary">
              {hero.secondaryCta.label}
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-3">
            {hero.frames.map((frame) => (
              <div key={frame.label}>
                <dt className="eyebrow">{frame.label}</dt>
                <dd className="mt-1 font-display text-base font-semibold tracking-[-0.02em] text-text sm:text-lg">
                  {frame.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="reveal relative mx-auto w-full max-w-[26rem] lg:max-w-none">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-warm-deep">
            <div className="aspect-[4/5] w-full">
              <AssetImage
                image={hero.image}
                note={ui.imageFallbackNote}
                loading="eager"
                className="h-full w-full object-cover object-[center_32%] transition-transform duration-[1200ms] ease-editorial hover:scale-[1.03]"
              />
            </div>
            <div
              aria-hidden="true"
              className="hero-shade pointer-events-none absolute inset-0"
            />
            <div className="glass-pill absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-full border border-border px-4 py-2 backdrop-blur-md sm:inset-x-5 sm:bottom-5">
              <span className="flex min-w-0 items-center gap-2">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
                <span className="truncate font-mono text-[0.65rem] uppercase tracking-[0.12em] text-text">
                  {hero.caption}
                </span>
              </span>
              <span className="shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted">
                {brand.name}
              </span>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
