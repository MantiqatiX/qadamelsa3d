/**
 * Prefixes local public/static asset paths with Vite's deployment base.
 * A changing query version bypasses stale browser and service-worker image caches.
 */
export function resolveAssetUrl(src: string): string {
  if (!src) return src;

  // Leave fully-qualified, protocol-relative, and inline data/blob URLs untouched.
  if (/^(?:[a-z][a-z\\d+.-]*:|\\/\\/)/i.test(src)) {
    return src;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = src.replace(/^\\/+/, '');
  const separator = cleanPath.includes('?') ? '&' : '?';
  return `${normalizedBase}${cleanPath}${separator}asset-version=3`;
}
