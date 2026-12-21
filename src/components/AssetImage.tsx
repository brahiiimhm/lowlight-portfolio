import { useEffect, useState } from 'react';
import type { ImageSlot } from '../config/types';

interface AssetImageProps {
  image: ImageSlot;
  note: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Image slot with a branded fallback. If the asset in /public is missing or
 * fails to load, the layout keeps its shape and shows the slot path instead.
 */
export function AssetImage({ image, note, className = '', loading = 'lazy' }: AssetImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [image.src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={image.alt}
        className={`flex h-full w-full flex-col justify-between bg-[radial-gradient(120%_120%_at_85%_10%,var(--color-warm-deep)_0%,color-mix(in_srgb,var(--color-warm-deep)_58%,var(--color-surface))_28%,var(--color-surface)_58%,var(--color-bg)_100%)] p-5 sm:p-6 ${className}`}
      >
        <span aria-hidden="true" className="h-2 w-8 rounded-full bg-accent" />
        <div className="space-y-1">
          <p className="font-display text-2xl font-semibold leading-none tracking-[-0.03em] text-text">
            {image.fallbackLabel}
          </p>
          <p className="font-mono text-[0.68rem] leading-relaxed tracking-[0.04em] text-muted">
            {note} <code className="text-text">{image.src}</code>
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={image.src}
      alt={image.alt}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
