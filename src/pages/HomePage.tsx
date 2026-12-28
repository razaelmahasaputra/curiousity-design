import { useMemo, useState, type MouseEvent } from "react";
import { Badge } from "../components/ui/badge";
import { Button, buttonVariants } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Link } from "../components/ui/link";
import { Separator } from "../components/ui/separator";
import { CATEGORIES, COMPONENTS, type Category } from "../data/catalog";
import { usePageMeta } from "../lib/router";

export function HomePage({
  navClick,
}: {
  navClick: (path: string) => (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  usePageMeta(
    "Components & Documentation",
    "Browse 12 Curiosity Design UI components with live previews, API docs, design tokens, and an installable shadcn registry.",
    "/",
  );

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMPONENTS.filter((component) => {
      if (category !== "All" && component.category !== category) return false;
      if (!q) return true;
      return (
        component.name.toLowerCase().includes(q) ||
        component.summary.toLowerCase().includes(q) ||
        component.slug.includes(q)
      );
    });
  }, [query, category]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 md:py-14">
      <section aria-labelledby="home-heading" className="max-w-3xl">
        <Badge variant="accent">Curiosity Design</Badge>
        <h1
          id="home-heading"
          className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-[var(--text-primary)]"
        >
          Components for the <span className="text-[var(--accent)]">curious</span> builder.
        </h1>
        <p className="mt-4 text-base md:text-lg text-[var(--text-secondary)] leading-relaxed">
          Twelve copied-in UI components built on a single dark navy canvas, square geometry,
          and a top-right fox facet. Explore live examples, read the API, or install them
          directly from the shadcn registry.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#catalog"
            className={buttonVariants({ variant: "default" }) + " relative min-h-11"}
          >
            <span className="facet-cut-sm block">
              <span aria-hidden="true" className="facet-edge-sm" />
              Browse components
            </span>
          </a>
          <a
            href="/docs"
            onClick={navClick("/docs")}
            className={buttonVariants({ variant: "outline" }) + " min-h-11"}
          >
            Installation guide
          </a>
        </div>
      </section>

      <div className="mt-10 border-t-2 border-[var(--accent)]/20" />

      <section id="catalog" aria-labelledby="catalog-heading" className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="catalog-heading" className="text-2xl md:text-3xl font-bold tracking-tight">
              Component catalog
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Real source files, live previews, and installation commands for each component.
            </p>
          </div>
          <p className="text-sm text-[var(--text-secondary)]" role="status">
            Showing {filtered.length} of {COMPONENTS.length} components
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-[minmax(0,20rem)_1fr] md:items-start">
          <div className="grid gap-1.5">
            <label htmlFor="catalog-search" className="text-sm font-medium">
              Filter components
            </label>
            <Input
              id="catalog-search"
              type="search"
              placeholder="Search by name or keyword"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-h-11 sm:min-h-9"
            />
          </div>
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {(["All", ...CATEGORIES] as const).map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(item)}
                  className={`min-h-11 sm:min-h-8 rounded-none border px-3 text-xs font-medium transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus)] focus-visible:outline-offset-2 ${
                    active
                      ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-fg)]"
                      : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <Separator className="my-8" />

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((component) => (
              <Card
                key={component.slug}
                className="facet-cut relative transition-colors duration-150 ease-out"
              >
                <span aria-hidden="true" className="facet-edge" />
                <CardHeader>
                  <div className="flex items-center justify-between gap-2 pr-5">
                    <Badge>{component.category}</Badge>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {component.slug}
                    </span>
                  </div>
                  <CardTitle className="pt-2">
                    <Link href={`/components/${component.slug}`} onClick={navClick(`/components/${component.slug}`)}>
                      {component.name}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <CardDescription className="leading-relaxed">
                    {component.summary}
                  </CardDescription>
                  <Link
                    href={`/components/${component.slug}`}
                    onClick={navClick(`/components/${component.slug}`)}
                    className="text-xs font-semibold"
                  >
                    View docs for {component.name}
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="border border-[var(--border)] bg-[var(--surface-muted)] p-8 text-center" role="status">
            <p className="m-0 text-sm text-[var(--text-secondary)]">
              No components match &ldquo;{query}&rdquo; in {category}.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-4 min-h-11 sm:min-h-8"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}
