// File: src/components/usePageTitle.ts  (fanitt-website)
// Keeps <title>, description, canonical and share tags right as people move between pages.
// Default text per page lives in src/config/seo.json (also used at build time by scripts/seo.mjs).
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SEO from '@/config/seo.json';

type Page = { title: string; description: string };
const PAGES = SEO.pages as Record<string, Page>;
const HOME = PAGES['/'];

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
    const m = selector.match(/\[(\w+)="([^"]+)"\]/);
    if (m) el.setAttribute(m[1], m[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function apply(title: string, description: string) {
  document.title = title;
  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);
}

/** Put once in App, before <Routes>, so pages that call usePageTitle can override it. */
export function RouteSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
    const page = PAGES[path] ?? HOME;
    apply(page.title, page.description);
    const url = SEO.site + (path === '/' ? '/' : path + '/');
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:url"]', 'content', url);
    const hidden = SEO.noindex.some((p) => path === p || path.startsWith(p + '/'));
    setMeta('meta[name="robots"]', 'content', hidden ? 'noindex' : 'index, follow');
  }, [pathname]);
  return null;
}

/** For pages whose title depends on data (legal docs, store items…). */
export function usePageTitle(title?: string, description?: string) {
  useEffect(() => {
    if (!title) return;
    apply(`${title} | Fanitt`, description || HOME.description);
  }, [title, description]);
}