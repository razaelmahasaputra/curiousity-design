import { useCallback, useEffect, useState, type MouseEvent } from "react";

export const BASE_PATH = "/t/curiousity-design";

export function normalizePath(path: string): string {
  const trimmed = path.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function isMounted(): boolean {
  const pathname = normalizePath(window.location.pathname);
  return pathname === BASE_PATH || pathname.startsWith(`${BASE_PATH}/`);
}

export function stripBase(pathname: string): string {
  const normalized = normalizePath(pathname);
  if (!isMounted()) return normalized;
  if (normalized === BASE_PATH) return "/";
  if (normalized.startsWith(`${BASE_PATH}/`)) {
    return normalized.slice(BASE_PATH.length);
  }
  return normalized;
}

export function prefixPath(path: string): string {
  const normalized = normalizePath(path);
  if (!isMounted()) return normalized;
  if (normalized === BASE_PATH || normalized.startsWith(`${BASE_PATH}/`)) {
    return normalized;
  }
  return normalized === "/" ? BASE_PATH : `${BASE_PATH}${normalized}`;
}

export function useRoute() {
  const [path, setPath] = useState(() => stripBase(window.location.pathname));

  let routeAnnouncer: HTMLElement | null = null;

  const getRouteAnnouncer = () => {
    if (!routeAnnouncer) {
      routeAnnouncer = document.createElement("div");
      routeAnnouncer.setAttribute("aria-live", "polite");
      routeAnnouncer.setAttribute("aria-atomic", "true");
      routeAnnouncer.style.position = "absolute";
      routeAnnouncer.style.width = "1px";
      routeAnnouncer.style.height = "1px";
      routeAnnouncer.style.padding = "0";
      routeAnnouncer.style.margin = "-1px";
      routeAnnouncer.style.overflow = "hidden";
      routeAnnouncer.style.border = "0";
      routeAnnouncer.style.clip = "rect(0, 0, 0, 0)";
      routeAnnouncer.style.whiteSpace = "nowrap";
      document.body.appendChild(routeAnnouncer);
    }
    return routeAnnouncer;
  };

  useEffect(() => {
    const onPopState = () => {
      const next = stripBase(window.location.pathname);
      setPath(next);
      window.scrollTo(0, 0);
      const main = document.getElementById("main");
      if (main) {
        main.focus({ preventScroll: true });
      }
      getRouteAnnouncer().textContent = `Navigated to ${next}.`;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((next: string) => {
    const normalized = normalizePath(next);
    if (normalized !== stripBase(window.location.pathname)) {
      window.history.pushState({}, "", prefixPath(normalized));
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
    const url = window.location.origin + prefixPath(normalizePath(path));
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
