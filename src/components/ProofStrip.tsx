import type { SiteConfig } from '../config/types';

interface ProofStripProps {
  config: SiteConfig;
}

export function ProofStrip({ config }: ProofStripProps) {
  const { proof } = config;

  return (
    <section aria-label={proof.label} className="border-y border-border bg-surface">
      <div className="shell py-10 sm:py-12">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <p className="eyebrow">{proof.label}</p>
          <p className="text-sm text-muted">{proof.note}</p>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {proof.items.map((item) => (
            <div key={item.label} className="reveal">
              <dd className="display-title text-[clamp(2.4rem,5vw,4rem)]">{item.value}</dd>
              <dt className="mt-2 font-display text-base font-semibold tracking-[-0.02em] text-text">
                {item.label}
              </dt>
              <p className="mt-1 text-sm leading-snug text-muted">{item.note}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
