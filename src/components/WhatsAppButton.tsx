import type { SiteConfig } from '../config/types';
import { whatsappUrl } from '../lib/leads';

interface WhatsAppButtonProps {
  config: SiteConfig;
  variant?: 'floating' | 'inline';
}

export function WhatsAppIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 8.8c.3 2.4 2 4.1 4.4 4.4l.9-1.4 1.7.9c-.5 1.1-1.5 1.6-2.7 1.5-2.9-.3-5-2.4-5.3-5.3-.1-1.2.4-2.2 1.5-2.7l.9 1.7L9 8.8z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Fixed WhatsApp action for the public site. */
export function WhatsAppButton({ config, variant = 'floating' }: WhatsAppButtonProps) {
  const { whatsapp } = config;
  const href = whatsappUrl(whatsapp.number, whatsapp.message);

  if (variant === 'inline') {
    return (
      <a href={href} target="_blank" rel="noreferrer" className="btn-primary">
        <WhatsAppIcon />
        {whatsapp.ctaLabel}
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={whatsapp.floatingAriaLabel}
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-14 items-center gap-2 rounded-full bg-accent px-5 font-body text-sm font-semibold text-accent-ink transition duration-300 ease-editorial hover:-translate-y-0.5 hover:bg-text sm:bottom-7 sm:right-7"
      style={{ boxShadow: '0 16px 36px -14px color-mix(in srgb, var(--color-accent) 70%, var(--color-bg))' }}
    >
      <WhatsAppIcon className="size-6" />
      <span className="whitespace-nowrap">{whatsapp.ctaLabel}</span>
    </a>
  );
}
