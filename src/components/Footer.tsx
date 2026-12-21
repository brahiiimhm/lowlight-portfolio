import type { SiteConfig } from '../config/types';

interface FooterProps {
  config: SiteConfig;
}

export function Footer({ config }: FooterProps) {
  const { brand, footer } = config;

  return (
    <footer className="border-t border-border bg-surface">
      <div className="shell py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <a href="#top" className="inline-flex items-center gap-2.5" aria-label={brand.name}>
              <span aria-hidden="true" className="block size-2.5 rounded-[3px] bg-accent" />
              <span className="font-display text-xl font-bold tracking-[-0.03em] text-text">
                {brand.shortName}
              </span>
            </a>
            <p className="mt-4 max-w-xs text-pretty text-[0.98rem] leading-relaxed text-muted">
              {footer.tagline}
            </p>
          </div>

          <div>
            <p className="eyebrow">{footer.socialLabel}</p>
            <ul className="mt-4 space-y-2.5">
              {footer.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-baseline gap-2 text-[0.98rem] text-text transition-colors hover:text-accent"
                  >
                    <span>{social.label}</span>
                    <span className="font-mono text-[0.7rem] tracking-[0.04em] text-muted">
                      {social.handle}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">{footer.email}</p>
            <p className="mt-3 text-[0.98rem] text-muted">{footer.location}</p>
            <a
              href="#top"
              className="group mt-6 inline-flex items-center gap-2 font-display text-base font-semibold tracking-[-0.02em] text-text transition-colors hover:text-accent"
            >
              {footer.backToTop}
              <svg aria-hidden="true" viewBox="0 0 16 16" className="arrow-mark size-4 -rotate-90" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 pt-5 sm:flex-row sm:items-center">
          <p className="text-sm text-muted">{footer.legal}</p>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted">{brand.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
