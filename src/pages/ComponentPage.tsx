import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { Badge } from "../components/ui/badge";
import { CodeBlock } from "../components/CodeBlock";
import { ComponentPreview } from "../components/ComponentPreview";
import { Link } from "../components/ui/link";
import { Separator } from "../components/ui/separator";
import { COMPONENTS, REGISTRY_BASE, getComponent } from "../data/catalog";
import { usePageMeta } from "../lib/router";

interface RegistryFile {
  path: string;
  content: string;
  type: string;
}

interface RegistryItem {
  name: string;
  type: string;
  dependencies: string[];
  registryDependencies: string[];
  files: RegistryFile[];
}

export function ComponentPage({
  slug,
  navClick,
}: {
  slug: string;
  navClick: (path: string) => (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const component = getComponent(slug);
  const [registry, setRegistry] = useState<{ slug: string; item: RegistryItem } | null>(null);
  const [registryError, setRegistryError] = useState<{ slug: string; message: string } | null>(null);

  usePageMeta(
    component ? `${component.name} component` : "Component not found",
    component ? component.summary : "The requested component does not exist.",
    `/components/${slug}`,
  );

  const loadRegistry = useCallback(() => {
    let active = true;
    setRegistryError(null);
    fetch(`${REGISTRY_BASE}/items/${slug}.json`)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<RegistryItem>;
      })
      .then((item) => {
        if (active) setRegistry({ slug, item });
      })
      .catch(() => {
        if (active)
          setRegistryError({ slug, message: "The registry item could not be loaded." });
      });
    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    const cancel = loadRegistry();
    return () => cancel();
  }, [slug, loadRegistry]);

  const currentRegistry = registry?.slug === slug ? registry.item : null;
  const currentError = registryError?.slug === slug ? registryError.message : null;

  if (!component) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20">
        <h1 className="text-3xl font-bold">Component not found</h1>
        <p className="mt-3 text-[var(--text-secondary)]">
          There is no component named &ldquo;{slug}&rdquo; in the catalog.
        </p>
        <p className="mt-6">
          <Link href="/" onClick={navClick("/")}>
            Back to the component catalog
          </Link>
        </p>
      </div>
    );
  }

  const index = COMPONENTS.findIndex((item) => item.slug === slug);
  const previous = index > 0 ? COMPONENTS[index - 1] : null;
  const next = index < COMPONENTS.length - 1 ? COMPONENTS[index + 1] : null;
  const installCommand = `npx shadcn@latest add @curiosity-ui/${slug}`;
  const registryUrl = `${REGISTRY_BASE}/items/${slug}.json`;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 md:py-14">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
        <Link href="/" onClick={navClick("/")}>
          Catalog
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-[var(--text-secondary)]">
          {component.name}
        </span>
      </nav>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">{component.name}</h1>
          <Badge variant="accent">{component.category}</Badge>
        </div>
        <p className="mt-3 text-base text-[var(--text-secondary)] leading-relaxed">
          {component.summary}
        </p>
        <p className="mt-3 font-mono text-xs text-[var(--text-muted)]">
          Exports: {component.exports.join(", ")}
        </p>
      </header>

      <Separator className="my-10" />

      <section aria-labelledby="preview-heading">
        <h2 id="preview-heading" className="text-xl font-bold">
          Live preview
        </h2>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Rendered with the actual component source from this repository.
        </p>
        <div className="mt-4 border border-[var(--border)] bg-[var(--surface-muted)] p-5 md:p-8 min-h-40">
          <ComponentPreview slug={slug} />
        </div>
      </section>

      <section aria-labelledby="install-heading" className="mt-12">
        <h2 id="install-heading" className="text-xl font-bold">
          Install
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Configure the <code className="font-mono text-[var(--accent)]">curiosity-ui</code> registry in{" "}
          <code className="font-mono">components.json</code>, then run:
        </p>
        <div className="mt-4">
          <CodeBlock code={installCommand} label="Terminal" singleLine />
        </div>
        <p className="mt-3 text-sm text-[var(--text-muted)]">
          Registry item:{" "}
          <Link href={registryUrl} onClick={navClick(registryUrl)}>
            {slug}.json
          </Link>
        </p>
      </section>

      <section aria-labelledby="usage-heading" className="mt-12">
        <h2 id="usage-heading" className="text-xl font-bold">
          Usage
        </h2>
        <div className="mt-4">
          <CodeBlock code={component.usage} label={`${component.name}.tsx`} />
        </div>
      </section>

      <section aria-labelledby="api-heading" className="mt-12">
        <h2 id="api-heading" className="text-xl font-bold">
          API
        </h2>
        <div
          className="mt-4 overflow-x-auto border border-[var(--border)] focus-visible:outline-2 focus-visible:outline-[var(--focus)] focus-visible:outline-offset-2"
          tabIndex={0}
          role="region"
          aria-label="Tabel API komponen"
        >
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[var(--surface-muted)] text-xs uppercase tracking-wide text-[var(--text-secondary)]">
                <th scope="col" className="p-3 border-b border-[var(--border)]">Prop</th>
                <th scope="col" className="p-3 border-b border-[var(--border)]">Type</th>
                <th scope="col" className="p-3 border-b border-[var(--border)]">Default</th>
                <th scope="col" className="p-3 border-b border-[var(--border)]">Description</th>
              </tr>
            </thead>
            <tbody>
              {component.props.map((prop) => (
                <tr key={prop.name} className="align-top">
                  <th scope="row" className="p-3 font-mono text-xs font-semibold border-b border-[var(--border)]">
                    {prop.name}
                  </th>
                  <td className="p-3 font-mono text-xs text-[var(--accent)] border-b border-[var(--border)]">
                    {prop.type}
                  </td>
                  <td className="p-3 font-mono text-xs text-[var(--text-muted)] border-b border-[var(--border)]">
                    {prop.defaultValue ?? "none"}
                  </td>
                  <td className="p-3 text-sm text-[var(--text-secondary)] border-b border-[var(--border)]">
                    {prop.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="source-heading" className="mt-12">
        <h2 id="source-heading" className="text-xl font-bold">
          Source & dependencies
        </h2>
        {currentError ? (
          <>
            <p role="alert" className="mt-4 text-sm text-[var(--text-secondary)]">
              {currentError} You can still open the{" "}
              <Link href={`${REGISTRY_BASE}/index.json`} onClick={navClick(`${REGISTRY_BASE}/index.json`)}>
                registry index
              </Link>
              .
            </p>
            <button
              type="button"
              onClick={loadRegistry}
              className="mt-3 inline-flex items-center gap-1.5 rounded-none border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-[var(--focus)] focus-visible:outline-offset-2"
            >
              Coba lagi
            </button>
          </>
        ) : currentRegistry ? (
          <div className="mt-4 grid grid-cols-1 gap-4 min-w-0">
            <div className="flex flex-wrap gap-2">
              {currentRegistry.dependencies.map((dep) => (
                <Badge key={dep}>{dep}</Badge>
              ))}
            </div>
            {currentRegistry.files.map((file) => (
              <CodeBlock key={file.path} code={file.content.trimEnd()} label={file.path} />
            ))}
          </div>
        ) : (
          <>
            <div
              role="status"
              aria-label="Loading registry source"
              className="mt-4 flex w-[32%] gap-2"
            >
              <div className="h-4 w-full skeleton-bar rounded-none" />
              <div className="h-4 w-[60%] skeleton-bar rounded-none" />
            </div>
            <p role="status" className="mt-2 text-sm text-[var(--text-muted)]">
              Loading registry source...
            </p>
          </>
        )}
      </section>

      <section aria-labelledby="notes-heading" className="mt-12">
        <h2 id="notes-heading" className="text-xl font-bold">
          Design notes
        </h2>
        <ul className="mt-4 grid gap-2 pl-5 text-sm text-[var(--text-secondary)] list-disc">
          {component.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>

      <Separator className="my-10" />

      <nav aria-label="Adjacent components" className="flex flex-wrap justify-between gap-4">
        {previous ? (
          <Link href={`/components/${previous.slug}`} onClick={navClick(`/components/${previous.slug}`)}>
            Previous: {previous.name}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/components/${next.slug}`} onClick={navClick(`/components/${next.slug}`)}>
            Next: {next.name}
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
