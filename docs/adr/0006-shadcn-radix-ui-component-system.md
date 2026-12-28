# shadcn/Radix UI component system under Curiosity Design

We adopted shadcn-style UI components (copied into `src/components/ui/`, not installed as a package) built on Radix UI primitives, styled with Tailwind CSS 4 and Curiosity Design variables (`--bg`, `--accent-solid`, `--text-primary`, `--border`, `--focus`, etc.). The first components are Button and Card; more (Input, Dialog, etc.) follow the same template.

## Considered Options

- **Plain HTML + Tailwind only**: simpler and zero-dependency, but loses accessible primitives (focus management, keyboard behavior, ARIA) that Radix provides out of the box.
- **shadcn + Radix UI (chosen)**: accessible, composable primitives copied into the project source, styled with Curiosity Design tokens. Trade-off: extra dependencies (`class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`, `radix-ui`) and the shadcn config file, in exchange for correct interactive behavior without reinventing it.

## Consequences

- `src/components/ui/` is the template directory; components are copied, not imported from npm.
- Curiosity Design rules still apply: square corners (radius 0), fox-facet cut on top-right of cards/primary buttons, navy canvas, favicon-blue accent, Fox Spark only at success moments, reduced motion honored.
- `src/index.css` now imports shadcn/tailwind.css and Geist Variable font; Curiosity Design variables remain the source of truth for colors.
- Reversed only if we decide to drop Radix and re-implement primitives by hand — meaningful cost, so worth recording.
