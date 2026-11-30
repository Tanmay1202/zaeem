import { useEffect } from 'react';

const FALLBACK_ORIGIN = 'https://zaeem.example.com';

function resolveClientOrigin(): string {
  const buildOrigin = (import.meta.env.VITE_RESOLVED_SITE_URL as string | undefined)?.trim();
  if (buildOrigin) return buildOrigin;
  if (
    typeof window !== 'undefined' &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1'
  ) {
    return window.location.origin;
  }
  return FALLBACK_ORIGIN;
}

export function useDocumentTitle(title: string, description: string, canonicalPath = '/') {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    const origin = resolveClientOrigin();
    const canonicalUrl = `${origin}${canonicalPath}`;
    setMeta('meta[property="og:url"]', canonicalUrl);
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.setAttribute('href', canonicalUrl);
  }, [title, description, canonicalPath]);
}
