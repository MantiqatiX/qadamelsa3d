/**
 * Prefixes local public/static asset paths with Vite's deployment base.
 * This is required for GitHub Pages project sites served below /<repo>/.
 */
export function resolveAssetUrl(src: string): string {
  if (!src) return src;

  // Leave fully-qualified, protocol-relative, and inline data/blob URLs untouched.
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(src)) {
    return src;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${src.replace(/^\/+/, '')}`;
}
