import { useEffect } from 'react';
import { siteContent } from '../data/siteContent';

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
}

/**
 * Sets per-route document title, meta description, canonical, Open Graph,
 * Twitter Card tags, and Organization JSON-LD using only confirmed facts.
 */
export function usePageMeta({ title, description, path }: PageMetaOptions) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attrName: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const canonicalUrl = `https://orvilo.com${path === '/' ? '/' : path}`;
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    const ldId = 'orvilo-org-jsonld';
    let ld = document.getElementById(ldId) as HTMLScriptElement | null;
    if (!ld) {
      ld = document.createElement('script');
      ld.id = ldId;
      ld.type = 'application/ld+json';
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: siteContent.brand.name,
      description: `${siteContent.brand.positioning} ${siteContent.brand.statement}`,
      email: siteContent.brand.officialEmail,
      founder: {
        '@type': 'Person',
        name: siteContent.brand.founder.name,
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'BTM Stage 1, Bangalore',
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
    });
  }, [title, description, path]);
}
