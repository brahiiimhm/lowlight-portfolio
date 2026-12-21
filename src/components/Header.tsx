import { useState } from 'react';
import type { SiteConfig } from '../config/types';

interface HeaderProps {
  config: SiteConfig;
}

export function Header({ config }: HeaderProps) {
  const { brand, nav, ui } = config;
  const [open, setOpen] = useState(false);

  return (
    <header className="header-glass sticky top-0 z-50 border-b border-border backdrop-blur-md">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-ink"
      >
        {ui.skipToContent}
      </a>
      <div className="shell flex h-16 items-center justify-between gap-4 sm:h-20">
        <a href="#top" className="group inline-flex items-center gap-2.5" aria-label={brand.name}>
          <span
            aria-hidden="true"
            className="block size-2.5 rounded-[3px] bg-accent transition-transform duration-300 ease-editorial group-hover:rotate-45"
          />
          <span className="font-display text-lg font-bold tracking-[-0.03em] text-text sm:text-xl">
            {brand.shortName}
          </span>
        </a>

        <nav aria-label={nav.ariaLabel} className="hidden items-center gap-7 md:flex">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 font-body text-sm font-medium text-muted transition-colors duration-200 hover:text-text"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 ease-editorial group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={nav.cta.href} className="btn-primary hidden !min-h-10 !px-5 !py-2 sm:inline-flex">
            {nav.cta.label}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex min-h-10 items-center rounded-full border border-border px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-text transition-colors hover:border-accent hover:text-accent md:hidden"
          >
            {nav.menuLabel}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-border bg-surface md:hidden">
          <nav aria-label={nav.ariaLabel} className="shell flex flex-col py-3">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-border py-3.5 font-display text-xl font-semibold tracking-[-0.02em] text-text last:border-b-0"
              >
                {link.label}
                <span aria-hidden="true" className="text-accent">
                  +
                </span>
              </a>
            ))}
            <a href={nav.cta.href} onClick={() => setOpen(false)} className="btn-primary mt-4 w-full">
              {nav.cta.label}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
