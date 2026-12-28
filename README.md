# Curiosity Design

Component catalog, live examples, documentation, and installable shadcn registry for **Curiosity Design**: a single dark navy UI language with square geometry, a top-right fox facet, and favicon blue as the only action accent.

Live site: https://curiousity-design.vercel.app

## What is here

- `src/components/ui/` - 12 copied-in UI components: `avatar`, `badge`, `bottom-navbar`, `button`, `card`, `dialog`, `input`, `language-badge`, `link`, `repo-placeholder`, `separator`, `skeleton`.
- `src/lib/utils.ts` - the `cn()` helper (`clsx` + `tailwind-merge`).
- `src/index.css` - Curiosity Design tokens, fox-facet utilities, spring press, and reduced-motion rules.
- `public/t/curiousity-design/components/registry/` - shadcn registry index and 12 item JSON files.
- `src/pages/` - catalog home, component detail pages with live previews, getting started, design tokens, and design rules.
- `docs/adr/` and `docs/reference/` - design decisions (ADR 0005, ADR 0006) and the source project's `DESIGN.md` / `GLOSSARY.md`.

This repository is separate from the portfolio at `razaelmahasaputra/razael-fox`. The portfolio keeps its own copy of the components; this repo is the documentation and registry home.

## Local development

```bash
npm install
npm run dev
```

Checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Install components in another project

Add the registry namespace to `components.json`:

```json
{
  "registries": {
    "@curiosity-ui": "https://curiousity-design.vercel.app/t/curiousity-design/components/registry/items/{name}.json"
  }
}
```

Then install a component:

```bash
npx shadcn@latest add @curiosity-ui/button
```

Or fetch a registry item directly:

```bash
npx shadcn@latest add https://curiousity-design.vercel.app/t/curiousity-design/components/registry/items/button.json
```

A target project needs React 19, Tailwind CSS 4, the `@/*` path alias, the CSS variables from `src/index.css`, and `src/lib/utils.ts` (included in every registry item). Each item lists its npm dependencies in its JSON file.

## Design rules

- One dark navy canvas (`#030409`), favicon blue (`#7393e8` text, `#193d9a` solid) as the only action accent. No light mode.
- Square corners everywhere (`rounded-none`), top-right fox facet on cards and primary buttons only (`.facet-cut`, `.facet-edge`).
- Measured spring press (180ms `cubic-bezier(0.34, 1.4, 0.64, 1)`) and 150ms color transitions. Reduced motion honored.
- Honest data states: skeleton for loading, no invented numbers in empty states, explicit errors with a retry action.
- Minimum 44px tap targets on mobile, visible `:focus-visible` outline (2px `var(--focus)`, 2px offset), semantic native controls.

See `/docs/tokens` and `/docs/design` on the live site for details.
