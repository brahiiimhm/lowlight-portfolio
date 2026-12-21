import type { SiteConfig, ThemeColorKey } from './config/types';

const COLOR_VARS: Record<ThemeColorKey, string> = {
  bg: '--color-bg',
  surface: '--color-surface',
  surfaceRaised: '--color-surface-raised',
  accent: '--color-accent',
  accentInk: '--color-accent-ink',
  text: '--color-text',
  muted: '--color-muted',
  border: '--color-border',
  warm: '--color-warm',
  warmDeep: '--color-warm-deep',
};

/** Push every config colour, font, and SEO value into the document. */
export function applySiteTheme(config: SiteConfig): void {
  const root = document.documentElement;

  (Object.keys(COLOR_VARS) as ThemeColorKey[]).forEach((key) => {
    root.style.setProperty(COLOR_VARS[key], config.theme.colors[key]);
  });

  root.style.setProperty('--font-display', config.theme.fonts.display);
  root.style.setProperty('--font-body', config.theme.fonts.body);
  root.style.setProperty('--font-accent', config.theme.fonts.accent);
  root.style.setProperty('--font-mono', config.theme.fonts.mono);

  document.title = config.seo.title;
  setMeta('name', 'description', config.seo.description);
  setMeta('name', 'theme-color', config.seo.themeColor);
  setMeta('name', 'application-name', config.brand.shortName);
  setMeta('property', 'og:site_name', config.brand.name);
  setMeta('property', 'og:title', config.seo.title);
  setMeta('property', 'og:description', config.seo.description);
  setMeta('property', 'og:image', config.seo.ogImage);
  setMeta('property', 'og:image:alt', config.brand.line);
  setMeta('property', 'og:url', window.location.href);
  setMeta('name', 'twitter:title', config.seo.title);
  setMeta('name', 'twitter:description', config.seo.description);
  setMeta('name', 'twitter:image', config.seo.ogImage);
  setMeta('name', 'twitter:image:alt', config.brand.line);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', window.location.href);
}

function setMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}
