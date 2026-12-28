import { type MouseEvent } from "react";
import { Badge } from "../components/ui/badge";
import { CodeBlock } from "../components/CodeBlock";
import { Link } from "../components/ui/link";
import { Separator } from "../components/ui/separator";
import { COMPONENTS, REGISTRY_BASE } from "../data/catalog";
import { usePageMeta } from "../lib/router";

type DocsSection = "start" | "tokens" | "design";

const TOKENS = [
  { name: "--bg", value: "#030409", use: "Page, card, and surface navy canvas" },
  { name: "--surface", value: "#030409", use: "Solid panel base, same navy as the canvas" },
  { name: "--surface-muted", value: "#0b0d12", use: "Inputs, hover washes, skeleton fills" },
  { name: "--text-primary", value: "#ffffff", use: "Headings and primary text" },
  { name: "--text-secondary", value: "#b6bcc8", use: "Descriptions and secondary labels" },
  { name: "--text-muted", value: "#858b99", use: "Captions and placeholder text" },
  { name: "--border", value: "#4d566b", use: "Neutral edges separating navy surfaces" },
  { name: "--accent", value: "#7393e8", use: "Accent text, links, icons, active states" },
  { name: "--accent-solid", value: "#193d9a", use: "Filled buttons, active chips, selection" },
  { name: "--accent-fg", value: "#ffffff", use: "Text on --accent-solid" },
  { name: "--focus", value: "#8fb0ff", use: "2px focus-visible outline with 2px offset" },
];

const REGISTRY_CONFIG = `{
  "registries": {
    "@curiosity-ui": "${REGISTRY_BASE}/items/{name}.json"
  }
}`;

const CN_CODE = `import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}`;

export function DocsPage({
  section,
  navClick,
}: {
  section: DocsSection;
  navClick: (path: string) => (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const isStart = section === "start";
  const isTokens = section === "tokens";
  usePageMeta(
    isStart ? "Getting Started" : isTokens ? "Design Tokens" : "Design Rules",
    isStart
      ? "Install Curiosity Design components with the shadcn CLI or copy them from the registry."
      : isTokens
        ? "Color tokens, typography, geometry, and motion rules of Curiosity Design."
        : "Curiosity Design rules: navy canvas, square fox-facet geometry, measured spring motion, and reduced-motion support.",
    isStart ? "/docs" : `/docs/${section}`,
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 md:py-14">
      <nav aria-label="Documentation sections" className="flex flex-wrap gap-2 hidden lg:flex">
        {[
          { label: "Getting started", href: "/docs", active: isStart },
          { label: "Design tokens", href: "/docs/tokens", active: isTokens },
          { label: "Design rules", href: "/docs/design", active: section === "design" },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={navClick(item.href)}
            aria-current={item.active ? "page" : undefined}
            className={`min-h-11 sm:min-h-9 inline-flex items-center rounded-none border px-3 text-xs font-medium transition-colors duration-150 ease-out ${
              item.active
                ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-fg)]"
                : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <Separator className="my-8" />

      {isStart ? (
        <article className="grid grid-cols-1 gap-8 min-w-0">
          <header>
            <Badge variant="accent">Documentation</Badge>
            <h1 className="mt-4 text-3xl md:text-4xl font-extrabold tracking-tight">
              Getting started
            </h1>
            <p className="mt-3 text-base text-[var(--text-secondary)] leading-relaxed">
              Curiosity Design components are copied into your project source through the
              shadcn CLI. They use React, Tailwind CSS 4, CSS variables, and a small{" "}
              <code className="font-mono">cn()</code> helper. There is no component npm package.
            </p>
          </header>

          <section aria-labelledby="prereq-heading">
            <h2 id="prereq-heading" className="text-xl font-bold">Prerequisites</h2>
            <ul className="mt-3 grid gap-2 pl-5 list-disc text-sm text-[var(--text-secondary)]">
              <li>React 19 and TypeScript with the <code className="font-mono">@/*</code> path alias.</li>
              <li>Tailwind CSS 4 and the token block from <Link href="/docs/tokens" onClick={navClick("/docs/tokens")}>Design tokens</Link>.</li>
              <li>
                Dependencies used by the components: <code className="font-mono">clsx</code>,{" "}
                <code className="font-mono">tailwind-merge</code>,{" "}
                <code className="font-mono">class-variance-authority</code>,{" "}
                <code className="font-mono">lucide-react</code>,{" "}
                <code className="font-mono">@iconify/react</code>.
              </li>
            </ul>
            <div className="mt-4">
              <CodeBlock code={CN_CODE} label="src/lib/utils.ts" />
            </div>
          </section>

          <section aria-labelledby="registry-heading">
            <h2 id="registry-heading" className="text-xl font-bold">1. Register the registry</h2>
            <p className="mt-2 text-base text-[var(--text-secondary)] leading-relaxed max-w-[65ch]">
              Add the <code className="font-mono">@curiosity-ui</code> namespace to your{" "}
              <code className="font-mono">components.json</code>:
            </p>
            <div className="mt-4">
              <CodeBlock code={REGISTRY_CONFIG} label="components.json" />
            </div>
          </section>

          <section aria-labelledby="install-heading">
            <h2 id="install-heading" className="text-xl font-bold">2. Add components</h2>
            <div className="mt-4">
              <CodeBlock code="npx shadcn@latest add @curiosity-ui/button" label="Terminal" singleLine />
            </div>
            <p className="mt-3 text-base text-[var(--text-secondary)] leading-relaxed max-w-[65ch]">
              Each registry item contains its component file and{" "}
              <code className="font-mono">lib/utils.ts</code>, plus the npm dependencies it needs.
              You can also fetch a single item directly:
            </p>
            <div className="mt-4">
              <CodeBlock
                code={`npx shadcn@latest add ${REGISTRY_BASE}/items/button.json`}
                label="Direct registry URL"
                singleLine
              />
            </div>
          </section>

          <section aria-labelledby="all-heading">
            <h2 id="all-heading" className="text-xl font-bold">All components</h2>
            <p className="mt-2 text-base text-[var(--text-secondary)] leading-relaxed max-w-[65ch]">
              Twelve items are published in the{" "}
              <Link href={`${REGISTRY_BASE}/index.json`} onClick={navClick(`${REGISTRY_BASE}/index.json`)}>
                registry index
              </Link>
              :
            </p>
            <div
              className="mt-4 overflow-x-auto border border-[var(--border)] focus-visible:outline-2 focus-visible:outline-[var(--focus)] focus-visible:outline-offset-2"
              tabIndex={0}
              role="region"
              aria-label="Tabel semua komponen"
            >
              <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[var(--surface-muted)] text-xs uppercase tracking-wide text-[var(--text-secondary)]">
                    <th scope="col" className="p-3 border-b border-[var(--border)]">Component</th>
                    <th scope="col" className="p-3 border-b border-[var(--border)]">Install command</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPONENTS.map((component) => (
                    <tr key={component.slug}>
                      <th scope="row" className="p-3 font-medium border-b border-[var(--border)]">
                        <Link
                          href={`/components/${component.slug}`}
                          onClick={navClick(`/components/${component.slug}`)}
                        >
                          {component.name}
                        </Link>
                      </th>
                      <td className="p-3 font-mono text-xs text-[var(--text-secondary)] border-b border-[var(--border)]">
                        npx shadcn@latest add @curiosity-ui/{component.slug}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </article>
      ) : isTokens ? (
        <article className="grid grid-cols-1 gap-8 min-w-0">
          <header>
            <Badge variant="accent">Design tokens</Badge>
            <h1 className="mt-4 text-3xl md:text-4xl font-extrabold tracking-tight">
              One dark navy theme
            </h1>
            <p className="mt-3 text-base text-[var(--text-secondary)] leading-relaxed">
              Curiosity Design has no light mode and no theme toggle. Page, cards, and
              surfaces share the same navy canvas; separation comes from the neutral border
              and muted-surface washes. Favicon blue is the only action accent.
            </p>
          </header>

          <section aria-labelledby="color-heading">
            <h2 id="color-heading" className="text-xl font-bold">Colors</h2>
            <div
              className="mt-4 overflow-x-auto border border-[var(--border)] focus-visible:outline-2 focus-visible:outline-[var(--focus)] focus-visible:outline-offset-2"
              tabIndex={0}
              role="region"
              aria-label="Tabel design tokens"
            >
              <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[var(--surface-muted)] text-xs uppercase tracking-wide text-[var(--text-secondary)]">
                    <th scope="col" className="p-3 border-b border-[var(--border)]">Token</th>
                    <th scope="col" className="p-3 border-b border-[var(--border)]">Value</th>
                    <th scope="col" className="p-3 border-b border-[var(--border)]">Use</th>
                  </tr>
                </thead>
                <tbody>
                  {TOKENS.map((token) => (
                    <tr key={token.name}>
                      <td className="p-3 font-mono text-xs border-b border-[var(--border)]">
                        <span className="inline-flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="inline-block w-4 h-4 rounded-none border border-[var(--border)] shrink-0"
                            style={{ backgroundColor: token.value }}
                          />
                          {token.name}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-xs text-[var(--accent)] border-b border-[var(--border)]">
                        {token.value}
                      </td>
                      <td className="p-3 text-sm text-[var(--text-secondary)] border-b border-[var(--border)]">
                        {token.use}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="type-heading">
            <h2 id="type-heading" className="text-xl font-bold">Typography</h2>
            <p className="mt-2 text-base text-[var(--text-secondary)] leading-relaxed max-w-[65ch]">
              The system font stack keeps text instant and platform-native:
              <code className="font-mono text-[var(--accent)]"> system-ui, -apple-system, &quot;Segoe UI&quot;, Roboto, sans-serif</code>.
              Prose inherits 16px; labels and dense descriptions use 14px; captions floor at 12px.
              Form fields stay at 16px on mobile to avoid iOS zoom on focus.
            </p>
          </section>

          <section aria-labelledby="geom-heading">
            <h2 id="geom-heading" className="text-xl font-bold">Geometry</h2>
            <ul className="mt-2 grid gap-2 pl-5 list-disc text-sm text-[var(--text-secondary)]">
              <li>Square corners everywhere: <code className="font-mono">rounded-none</code> on cards, buttons, inputs, chips, nav, avatars, and skeletons.</li>
              <li>The fox-facet cut appears on the top-right of cards and primary buttons only, drawn with <code className="font-mono">.facet-cut</code> and <code className="font-mono">.facet-edge</code>.</li>
              <li>One cut direction across the whole system.</li>
            </ul>
          </section>

          <section aria-labelledby="motion-heading">
            <h2 id="motion-heading" className="text-xl font-bold">Motion</h2>
            <ul className="mt-2 grid gap-2 pl-5 list-disc text-sm text-[var(--text-secondary)]">
              <li>Press feedback uses a 180ms spring bounce with <code className="font-mono">cubic-bezier(0.34, 1.4, 0.64, 1)</code>.</li>
              <li>State changes use <code className="font-mono">transition-colors duration-150 ease-out</code>; hover and passive scroll stay calm.</li>
              <li>Under <code className="font-mono">prefers-reduced-motion: reduce</code>, animation and transition durations are zeroed and the icon spring is disabled.</li>
            </ul>
          </section>

          <section aria-labelledby="a11y-heading">
            <h2 id="a11y-heading" className="text-xl font-bold">Accessibility</h2>
            <ul className="mt-2 grid gap-2 pl-5 list-disc text-sm text-[var(--text-secondary)]">
              <li>Visible <code className="font-mono">:focus-visible</code> outline (2px var(--focus), offset 2px).</li>
              <li>Minimum 44px tap target on mobile.</li>
              <li>Native interactive elements, accessible names for icon-only controls, and real labels on fields.</li>
              <li>Check the rendered contrast of your final composition. Token values are a starting point, not a site-wide AA claim.</li>
            </ul>
          </section>
        </article>
      ) : (
        <article className="grid grid-cols-1 gap-8 min-w-0">
          <header>
            <Badge variant="accent">Design rules</Badge>
            <h1 className="mt-4 text-3xl md:text-4xl font-extrabold tracking-tight">
              Curiosity Design
            </h1>
            <p className="mt-3 text-base text-[var(--text-secondary)] leading-relaxed">
              A dark navy design language whose fun lives in springy motion and bounded
              Fox Spark moments, rather than in busy color or copy. Adopted in ADR 0005.
            </p>
          </header>

          <section aria-labelledby="rules-heading" className="grid gap-5">
            <h2 id="rules-heading" className="text-xl font-bold">Rules</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Canvas and accent",
                  body: "One dark navy canvas and favicon blue as the only action or state accent. Language colors are secondary data color on repository cards only.",
                },
                {
                  title: "Square fox facet",
                  body: "No rounded UI anywhere. The top-right fox-facet cut belongs to cards and primary buttons only, with one cut direction everywhere.",
                },
                {
                  title: "Measured bounce",
                  body: "Springy entrance, press, and success moments. Hover and passive scroll stay calm. Exits are shorter than enters.",
                },
                {
                  title: "Fox Spark",
                  body: "The four-point brand star appears only at real success moments and bounded easter eggs. Never ambient decoration, never on hover alone.",
                },
                {
                  title: "Low-dose glass",
                  body: "Floating panels only, with a solid navy fallback on small screens. No decorative blobs, grids, or glow.",
                },
                {
                  title: "Honest data states",
                  body: "Skeleton while loading. Empty placeholders never resemble data. Errors state the failure explicitly and offer a retry action.",
                },
                {
                  title: "Reduced motion",
                  body: "Honored without exception. Meaning is preserved, animation is not.",
                },
                {
                  title: "Single theme",
                  body: "Dark navy only. No light mode and no theme toggle.",
                },
              ].map((rule) => (
                <div key={rule.title} className="border border-[var(--border)] bg-[var(--surface-muted)] p-4">
                  <h3 className="m-0 text-base font-semibold">{rule.title}</h3>
                  <p className="mt-2 mb-0 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {rule.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="references-heading">
            <h2 id="references-heading" className="text-xl font-bold">Source documents</h2>
            <ul className="mt-3 grid gap-2 pl-5 list-disc text-sm">
              <li>
                <Link
                  href="https://github.com/razaelmahasaputra/curiousity-design/blob/main/docs/adr/0005-curiosity-design.md"
                  onClick={navClick("https://github.com/razaelmahasaputra/curiousity-design/blob/main/docs/adr/0005-curiosity-design.md")}
                >
                  ADR 0005: Curiosity Design
                </Link>
              </li>
              <li>
                <Link
                  href="https://github.com/razaelmahasaputra/curiousity-design/blob/main/docs/adr/0006-shadcn-radix-ui-component-system.md"
                  onClick={navClick("https://github.com/razaelmahasaputra/curiousity-design/blob/main/docs/adr/0006-shadcn-radix-ui-component-system.md")}
                >
                  ADR 0006: shadcn/Radix UI component system
                </Link>
              </li>
              <li>
                <Link
                  href="https://github.com/razaelmahasaputra/curiousity-design/blob/main/docs/reference/DESIGN.md"
                  onClick={navClick("https://github.com/razaelmahasaputra/curiousity-design/blob/main/docs/reference/DESIGN.md")}
                >
                  Reference DESIGN.md from the source portfolio
                </Link>
              </li>
            </ul>
          </section>
        </article>
      )}
    </div>
  );
}
