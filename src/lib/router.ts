import { useCallback, useEffect, useState, type MouseEvent } from "react";

export const ORIGIN = "https://curiousity-design.vercel.app";

export function normalizePath(path: string): string {
  const trimmed = path.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function useRoute() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((next: string) => {
    const normalized = normalizePath(next);
    if (normalized !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, "", normalized);
    }
    setPath(normalized);
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      document.getElementById("main")?.focus({ preventScroll: true });
    });
  }, []);

  const navClick = useCallback(
    (next: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }
      // Keep real navigation for external URLs, direct file URLs, and anchors.
      if (/^(https?:|mailto:|#)/.test(next)) return;
      event.preventDefault();
      navigate(next);
    },
    [navigate],
  );

  return { path, navigate, navClick };
}

export function usePageMeta(title: string, description: string, path: string) {
  useEffect(() => {
    document.title = `${title} · Curiosity Design`;
    const url = ORIGIN + normalizePath(path);
    const setContent = (selector: string, value: string) => {
      document.head.querySelector(selector)?.setAttribute("content", value);
    };
    const setAttr = (selector: string, attr: string, value: string) => {
      document.head.querySelector(selector)?.setAttribute(attr, value);
    };
    setAttr('link[rel="canonical"]', "href", url);
    setContent('meta[name="description"]', description);
    setContent('meta[property="og:title"]', `${title} · Curiosity Design`);
    setContent('meta[property="og:description"]', description);
    setContent('meta[property="og:url"]', url);
    setContent('meta[name="twitter:title"]', `${title} · Curiosity Design`);
    setContent('meta[name="twitter:description"]', description);
  }, [title, description, path]);
}
