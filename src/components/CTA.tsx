import type { SiteConfig } from '../config/types';
import { ContactForm } from './ContactForm';
import { WhatsAppButton } from './WhatsAppButton';

interface CTAProps {
  config: SiteConfig;
}

export function CTA({ config }: CTAProps) {
  const { cta } = config;

  return (
    <section id="contact" className="section-pad scroll-mt-20">
      <div className="shell">
        <div className="reveal relative overflow-hidden rounded-[2rem] border border-border bg-surface p-7 sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -right-24 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,var(--color-warm-deep)_0%,color-mix(in_srgb,var(--color-warm-deep)_55%,transparent)_24%,color-mix(in_srgb,var(--color-warm-deep)_22%,transparent)_46%,transparent_72%)] opacity-80"
          />
          <div className="relative max-w-3xl">
            <p className="eyebrow">{cta.label}</p>
            <h2 className="display-title mt-5 text-balance text-[clamp(2.8rem,7.2vw,5.75rem)]">
              {cta.titleLead}{' '}
              <span className="accent-italic highlight-out text-accent">{cta.titleAccent}</span> {cta.titleTail}
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              {cta.body}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <WhatsAppButton config={config} variant="inline" />
              <a href={cta.primary.href} className="btn-secondary">
                {cta.primary.label}
              </a>
              <a
                href={cta.secondary.href}
                className="group inline-flex min-h-12 items-center gap-2 px-1 font-body text-sm font-semibold text-muted transition-colors duration-200 hover:text-accent"
              >
                {cta.secondary.label}
                <svg aria-hidden="true" viewBox="0 0 16 16" className="arrow-mark size-4 rotate-180" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <p className="mt-5 text-sm text-muted">{cta.note}</p>
            <ContactForm config={config} />
          </div>
        </div>
      </div>
    </section>
  );
}
