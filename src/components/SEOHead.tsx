import { useEffect } from 'react';
import { SITE_URL, DEFAULT_OG_IMAGE, PAGES_SEO } from '../utils/seoData';

export interface SEOHeadProps {
  pageKey?: keyof typeof PAGES_SEO;
  title?: string;
  description?: string;
  canonicalPath?: string;
  ogImage?: string;
  schema?: Record<string, any> | Array<Record<string, any>>;
}

export const SEOHead = ({
  pageKey,
  title,
  description,
  canonicalPath,
  ogImage,
  schema,
}: SEOHeadProps) => {
  const pageConfig = pageKey ? PAGES_SEO[pageKey] : undefined;

  const rawTitle = title || pageConfig?.title || 'Aubreys Building | Custom Carpentry & Building Tasmania';
  const fullTitle = rawTitle.includes('Aubreys Building') ? rawTitle : `${rawTitle} | Aubreys Building`;
  const desc = description || pageConfig?.description || 'Precision building and custom carpentry team based in Sheffield, Tasmania.';
  const path = canonicalPath || pageConfig?.canonicalPath || '/';
  const canonical = path.startsWith('http') ? path : `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  const image = ogImage || pageConfig?.ogImage || DEFAULT_OG_IMAGE;

  useEffect(() => {
    // 1. Title
    document.title = fullTitle;

    // 2. Meta Tag Setter
    const setMeta = (nameAttr: 'name' | 'property', attrValue: string, contentValue: string) => {
      let el = document.querySelector(`meta[${nameAttr}="${attrValue}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(nameAttr, attrValue);
        document.head.appendChild(el);
      }
      el.content = contentValue;
    };

    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:image', image);
    setMeta('property', 'og:url', canonical);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', desc);
    setMeta('name', 'twitter:image', image);

    // 3. Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical;

    // 4. Structured Data JSON-LD
    const existingSchemaScript = document.getElementById('dynamic-page-schema');
    if (existingSchemaScript) {
      existingSchemaScript.remove();
    }

    if (schema) {
      const script = document.createElement('script');
      script.id = 'dynamic-page-schema';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      const script = document.getElementById('dynamic-page-schema');
      if (script) {
        script.remove();
      }
    };
  }, [fullTitle, desc, image, canonical, schema]);

  return null;
};

export default SEOHead;
