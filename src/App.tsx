import { useEffect, useState, type MouseEvent } from "react";
import { BottomNavbar } from "./components/ui/bottom-navbar";
import { Link } from "./components/ui/link";
import { COMPONENTS, REGISTRY_BASE } from "./data/catalog";
import { usePageMeta, useRoute, prefixPath } from "./lib/router";
import { ComponentPage } from "./pages/ComponentPage";
import { DocsPage } from "./pages/DocsPage";
import { HomePage } from "./pages/HomePage";

const REPO_URL = "https://github.com/razaelmahasaputra/curiousity-design";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return isMobile;
}

function NotFoundPage({
  path,
  navClick,
}: {
  path: string;
  navClick: (path: string) => (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  usePageMeta("Page not found", "The requested page does not exist.", path);
  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <h1 className="text-3xl md:text-4xl font-extrabold">Page not found</h1>
      <p className="mt-3 text-[var(--text-secondary)]">
        There is no page at <code className="font-mono">{path}</code>.
      </p>
      <p className="mt-8">
        <Link href="/" onClick={navClick("/")}>
          Back to the component catalog
        </Link>
      </p>
    </div>
  );
}

export default function App() {
  const { path, navigate, navClick } = useRoute();
  const isMobile = useIsMobile();

  const topNav = [
    { label: "Catalog", href: "/", active: path === "/" || path.startsWith("/components/") },
    { label: "Getting started", href: "/docs", active: path === "/docs" },
    { label: "Tokens", href: "/docs/tokens", active: path === "/docs/tokens" },
    { label: "Design rules", href: "/docs/design", active: path === "/docs/design" },
  ];

  const mobileNavItems = [
    { href: "/", label: "Catalog", icon: "home" as const },
    { href: "/docs", label: "Docs", icon: "about" as const },
    { href: "/docs/tokens", label: "Tokens", icon: "contact" as const },
  ];
  const mobileActiveIndex = path.startsWith("/docs/tokens")
    ? 2
    : path.startsWith("/docs")
      ? 1
      : 0;

  const renderContent = () => {
    if (path === "/") return <HomePage navClick={navClick} />;
    if (path.startsWith("/components/")) {
      const slug = path.slice("/components/".length);
      return <ComponentPage slug={slug} navClick={navClick} />;
    }
    if (path === "/docs") return <DocsPage section="start" navClick={navClick} />;
    if (path === "/docs/tokens") return <DocsPage section="tokens" navClick={navClick} />;
    if (path === "/docs/design") return <DocsPage section="design" navClick={navClick} />;
    return <NotFoundPage path={path} navClick={navClick} />;
  };

  return (
    <div
      className={`flex flex-col min-h-dvh bg-[var(--bg)] relative z-10 ${
        isMobile ? "pb-[calc(5rem_+_env(safe-area-inset-bottom))]" : ""
      }`}
    >
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header className="sticky top-0 z-40 bg-[var(--surface)] border-b border-[var(--border)] pt-[env(safe-area-inset-top)]">
        <div className="max-w-7xl mx-auto w-full px-4 md:px-8 min-h-16 py-2 flex flex-wrap items-center justify-between gap-3">
          <a
            href={prefixPath("/")}
            onClick={navClick("/")}
            aria-label="Curiosity Design home"
            className="flex min-w-0 items-center gap-2 text-base md:text-lg font-bold text-[var(--accent)]"
          >
            <img src={`${import.meta.env.BASE_URL}transparent.png`} alt="" width={32} height={32} className="w-8 h-8 object-contain" />
            <span>Curiosity Design</span>
          </a>

          {!isMobile && (
            <nav aria-label="Main navigation" className="flex flex-wrap gap-1 items-center">
              {topNav.map((item) => (
                <a
                  key={item.href}
                  href={prefixPath(item.href)}
                  onClick={navClick(item.href)}
                  aria-current={item.active ? "page" : undefined}
                  className={`inline-flex items-center min-h-11 px-4 text-sm rounded-none transition-colors duration-150 ease-out ${
                    item.active
                      ? "text-[var(--accent)] bg-[var(--accent-solid)]/15 font-semibold"
                      : "text-[var(--text-secondary)] font-medium hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>

      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 flex flex-grow items-start gap-8">
        {!isMobile && (
          <aside
            aria-label="Documentation sidebar"
            className="hidden lg:block w-56 shrink-0 sticky top-24 self-start max-h-[calc(100dvh-8rem)] overflow-y-auto py-8 pr-4 border-r border-[var(--border)]"
          >
            <p className="m-0 mb-3 text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              Documentation
            </p>
            <ul className="m-0 mb-6 p-0 list-none grid gap-1">
              {topNav.slice(1).map((item) => (
                <li key={item.href}>
                  <a
                    href={prefixPath(item.href)}
                    onClick={navClick(item.href)}
                    aria-current={item.active ? "page" : undefined}
                    className={`block px-2 py-2 text-sm rounded-none transition-colors duration-150 ease-out ${
                      item.active
                        ? "text-[var(--accent)] bg-[var(--accent-solid)]/15 font-semibold"
                        : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <p className="m-0 mb-3 text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              Components
            </p>
            <ul className="m-0 p-0 list-none grid gap-1">
              {COMPONENTS.map((component) => {
                const href = `/components/${component.slug}`;
                const active = path === href;
                return (
                  <li key={component.slug}>
                    <a
                      href={prefixPath(href)}
                      onClick={navClick(href)}
                      aria-current={active ? "page" : undefined}
                      className={`block px-2 py-2 text-sm rounded-none transition-colors duration-150 ease-out ${
                        active
                          ? "text-[var(--accent)] bg-[var(--accent-solid)]/15 font-semibold"
                          : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {component.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </aside>
        )}

        <main id="main" tabIndex={-1} className="flex-grow min-w-0">
          {renderContent()}
        </main>
      </div>

      {!isMobile && (
        <footer className="bg-[var(--surface)] border-t border-[var(--border)] py-6 mt-auto">
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-wrap gap-4 justify-between items-center text-sm text-[var(--text-secondary)]">
            <p className="m-0">Curiosity Design component system and documentation.</p>
            <div className="flex flex-wrap gap-4">
              <Link href={REPO_URL} onClick={navClick(REPO_URL)}>
                GitHub repository
              </Link>
              <Link href={`${REGISTRY_BASE}/index.json`} onClick={navClick(`${REGISTRY_BASE}/index.json`)}>
                Registry index
              </Link>
            </div>
          </div>
        </footer>
      )}

      {isMobile && (
        <BottomNavbar
          items={mobileNavItems}
          activeIndex={mobileActiveIndex}
          onItemClick={(_index, item) => navigate(item.href)}
        />
      )}
    </div>
  );
}
