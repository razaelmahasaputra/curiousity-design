export type Category =
  | "Actions"
  | "Layout"
  | "Forms"
  | "Feedback"
  | "Navigation"
  | "Data display";

export interface PropDoc {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
}

export interface ComponentDoc {
  slug: string;
  name: string;
  category: Category;
  summary: string;
  exports: string[];
  props: PropDoc[];
  usage: string;
  notes: string[];
}

export const REGISTRY_BASE =
  "https://curiousity-design.vercel.app/t/curiousity-design/components/registry";

export const CATEGORIES: Category[] = [
  "Actions",
  "Layout",
  "Forms",
  "Feedback",
  "Navigation",
  "Data display",
];

export const COMPONENTS: ComponentDoc[] = [
  {
    slug: "button",
    name: "Button",
    category: "Actions",
    summary:
      "Primary action control with three visual variants, four sizes, square corners, and a top-right fox-facet cut on the default variant.",
    exports: ["Button", "buttonVariants", "ButtonProps"],
    props: [
      {
        name: "variant",
        type: '"default" | "outline" | "ghost"',
        defaultValue: '"default"',
        description: "Filled accent solid, bordered navy, or transparent ghost.",
      },
      {
        name: "size",
        type: '"default" | "sm" | "lg" | "icon"',
        defaultValue: '"default"',
        description: "Height and padding step, including a square icon-only size.",
      },
      {
        name: "...props",
        type: 'React.ComponentProps<"button">',
        description: "All native button attributes, including disabled and type.",
      },
    ],
    usage: `import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button>Save changes</Button>
      <Button variant="outline">Cancel</Button>
      <Button variant="ghost" size="sm">Dismiss</Button>
    </div>
  );
}`,
    notes: [
      "Default variant uses the facet-cut and facet-edge classes for the top-right fox facet.",
      "Focus-visible outline uses var(--focus) with a 2px offset; press feedback uses the 180ms spring bounce.",
      "Disabled state keeps pointer events off and reduces opacity to 50%.",
    ],
  },
  {
    slug: "card",
    name: "Card",
    category: "Layout",
    summary:
      "Square navy surface with composable header, title, description, content, and footer slots. Add facet-cut and facet-edge for the fox-facet silhouette.",
    exports: [
      "Card",
      "CardHeader",
      "CardTitle",
      "CardDescription",
      "CardContent",
      "CardFooter",
    ],
    props: [
      {
        name: "...props",
        type: "React.HTMLAttributes<HTMLDivElement>",
        description:
          "Forwarded to each slot div. Card renders with role=\"region\" and aria-label=\"Card\" by default.",
      },
      {
        name: "ref",
        type: "React.Ref<HTMLDivElement>",
        description: "Forwarded to the root Card element.",
      },
    ],
    usage: `import {
  Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter,
} from "@/components/ui/card";

export function Example() {
  return (
    <Card className="facet-cut relative">
      <span aria-hidden="true" className="facet-edge" />
      <CardHeader>
        <CardTitle>Fox facet</CardTitle>
        <CardDescription>Square corners, neutral border.</CardDescription>
      </CardHeader>
      <CardContent>Navy surface shared with the page canvas.</CardContent>
      <CardFooter>Optional footer slot</CardFooter>
    </Card>
  );
}`,
    notes: [
      "The facet cut is opt-in on Card so nested surfaces stay clean.",
      "Separation from the page comes from var(--border), not a different background color.",
    ],
  },
  {
    slug: "input",
    name: "Input",
    category: "Forms",
    summary:
      "Single-line text field or textarea with a navy fill, neutral border, and favicon-blue focus ring. Square corners in every state.",
    exports: ["Input", "InputProps", "TextareaProps"],
    props: [
      {
        name: "as",
        type: '"input" | "textarea"',
        defaultValue: '"input"',
        description: "Renders a native input or a non-resizable textarea.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        description:
          "Accepted in the type signature; this version does not map it to height classes. Use className to set height.",
      },
      {
        name: "...props",
        type: 'React.ComponentPropsWithoutRef<"input"> | React.ComponentPropsWithoutRef<"textarea">',
        description: "Native attributes for the selected element, including value, placeholder, and disabled.",
      },
    ],
    usage: `import { Input } from "@/components/ui/input";

export function Example() {
  return (
    <div className="grid gap-4">
      <label htmlFor="name" className="text-sm">Name</label>
      <Input id="name" placeholder="Your name" />
      <label htmlFor="message" className="text-sm">Message</label>
      <Input id="message" as="textarea" placeholder="Write a message" className="min-h-24" />
    </div>
  );
}`,
    notes: [
      "Always pair the field with a visible label.",
      "Disabled fields switch to var(--surface-muted) and cursor-not-allowed.",
      "Mobile font size should stay at 16px to avoid iOS zoom on focus.",
    ],
  },
  {
    slug: "badge",
    name: "Badge",
    category: "Data display",
    summary:
      "Inline label chip for categories and status. Neutral by default, with an accent variant for active state.",
    exports: ["Badge", "badgeVariants", "BadgeProps"],
    props: [
      {
        name: "variant",
        type: '"default" | "accent" | "outline"',
        defaultValue: '"default"',
        description: "Muted fill, accent tint, or transparent bordered chip.",
      },
      {
        name: "...props",
        type: "React.HTMLAttributes<HTMLSpanElement>",
        description: "Native span attributes.",
      },
    ],
    usage: `import { Badge } from "@/components/ui/badge";

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="accent">Accent</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  );
}`,
    notes: [
      "Badges are labels and status only. They are never used as a button background color.",
      "Language colors on project cards belong to LanguageBadge data display, not to Badge variants.",
    ],
  },
  {
    slug: "dialog",
    name: "Dialog",
    category: "Feedback",
    summary:
      "Native HTML dialog wrapper with low-dose glass framing, square inner panel, and composable header, body, and footer slots.",
    exports: [
      "Dialog",
      "DialogTrigger",
      "DialogContent",
      "DialogHeader",
      "DialogFooter",
      "DialogTitle",
      "DialogDescription",
    ],
    props: [
      {
        name: "...props on Dialog",
        type: "React.DialogHTMLAttributes<HTMLDialogElement>",
        description: "Native dialog attributes, including id, open, and onClose.",
      },
      {
        name: "...props on DialogTrigger",
        type: "React.ButtonHTMLAttributes<HTMLButtonElement>",
        description: "A plain button element; wire its onClick to showModal() on the dialog element.",
      },
      {
        name: "...props on slots",
        type: "React.HTMLAttributes<HTMLDivElement>",
        description: "Passed through to Content, Header, and Footer containers.",
      },
    ],
    usage: `import {
  Dialog, DialogTrigger, DialogContent, DialogHeader,
  DialogFooter, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function Example() {
  const getDialog = () =>
    document.getElementById("details-dialog") as HTMLDialogElement | null;

  return (
    <>
      <DialogTrigger onClick={() => getDialog()?.showModal()}>
        Open details
      </DialogTrigger>
      <Dialog id="details-dialog">
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Project details</DialogTitle>
            <DialogDescription>Real metadata from the source.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={() => getDialog()?.close()}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}`,
    notes: [
      "The native dialog element provides Escape-to-close and inert background handling.",
      "Dialog is a function component without forwardRef; address the underlying element by id or querySelector.",
      "index.css locks page scrolling while any dialog[open] exists and animates the panel in over 200ms.",
      "On small screens the glass panel falls back to a solid surface.",
    ],
  },
  {
    slug: "avatar",
    name: "Avatar",
    category: "Data display",
    summary:
      "Square 32px image with a neutral border and a text fallback when no source is available.",
    exports: ["Avatar", "AvatarProps"],
    props: [
      {
        name: "src",
        type: "string",
        description: "Image URL. When omitted, the fallback span is rendered.",
      },
      {
        name: "alt",
        type: "string",
        defaultValue: '""',
        description: "Image alternative text; defaults to empty for decorative use.",
      },
      {
        name: "fallback",
        type: "string",
        defaultValue: '"?"',
        description: "Short text shown inside the fallback square, hidden from screen readers.",
      },
      {
        name: "...props",
        type: "React.HTMLAttributes<HTMLImageElement>",
        description: "Forwarded to the img element when src is set.",
      },
    ],
    usage: `import { Avatar } from "@/components/ui/avatar";

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Avatar fallback="RF" />
      <Avatar src="/transparent.png" alt="Brand mark" />
    </div>
  );
}`,
    notes: [
      "Both the image and the fallback use rounded-none and a var(--border) border.",
      "Fallback text is aria-hidden; give the surrounding context an accessible name instead.",
    ],
  },
  {
    slug: "separator",
    name: "Separator",
    category: "Layout",
    summary:
      "Neutral horizontal or vertical divider built on a native hr element, decorative by default.",
    exports: ["Separator", "SeparatorProps"],
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        description: "Switches between a top border and a full-height left border.",
      },
      {
        name: "decorative",
        type: "boolean",
        defaultValue: "true",
        description: "Sets aria-hidden on the hr; set false when the divider carries meaning.",
      },
      {
        name: "...props",
        type: "React.HTMLAttributes<HTMLHRElement>",
        description: "Native hr attributes.",
      },
    ],
    usage: `import { Separator } from "@/components/ui/separator";

export function Example() {
  return (
    <div className="grid gap-4">
      <div>Above</div>
      <Separator />
      <div>Below</div>
    </div>
  );
}`,
    notes: [
      "Horizontal dividers use var(--border) over the shared navy canvas.",
      "Vertical dividers need a parent with an explicit height.",
    ],
  },
  {
    slug: "link",
    name: "Link",
    category: "Actions",
    summary:
      "Inline anchor styled with the favicon-blue text accent and a visible keyboard focus outline.",
    exports: ["Link", "LinkProps"],
    props: [
      {
        name: "...props",
        type: "React.AnchorHTMLAttributes<HTMLAnchorElement>",
        description: "All native anchor attributes, including href, target, and rel.",
      },
    ],
    usage: `import { Link } from "@/components/ui/link";

export function Example() {
  return <Link href="/docs/tokens">Explore design tokens</Link>;
}`,
    notes: [
      "Text uses var(--accent) and shifts to var(--accent-solid) on hover.",
      "Focus-visible uses a 2px var(--focus) outline with a 2px offset.",
    ],
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    category: "Feedback",
    summary:
      "Square muted-navy placeholder bar with an opacity pulse that stops under prefers-reduced-motion.",
    exports: ["Skeleton"],
    props: [
      {
        name: "className",
        type: "string",
        description: "Sets width and height, mirroring the geometry of the pending content.",
      },
      {
        name: "...props",
        type: "React.HTMLAttributes<HTMLDivElement>",
        description: "Forwarded to the wrapper div.",
      },
    ],
    usage: `import { Skeleton } from "@/components/ui/skeleton";

export function Example() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading content" className="grid gap-2">
      <Skeleton className="h-6 w-2/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
    </div>
  );
}`,
    notes: [
      "The pulse is a 1.6s opacity animation disabled under prefers-reduced-motion: reduce.",
      "Pair the bars with a parent status region and an honest loading label.",
    ],
  },
  {
    slug: "language-badge",
    name: "LanguageBadge",
    category: "Data display",
    summary:
      "Standalone language chip with an optional Iconify icon, square corners, and neutral border.",
    exports: ["LanguageBadge", "LanguageBadgeProps"],
    props: [
      {
        name: "language",
        type: "string",
        description: "Visible language label, for example TypeScript.",
      },
      {
        name: "icon",
        type: "string",
        description: "Optional Iconify icon name, for example devicon:typescript.",
      },
      {
        name: "className",
        type: "string",
        description: "Additional classes merged with cn().",
      },
    ],
    usage: `import { LanguageBadge } from "@/components/ui/language-badge";

export function Example() {
  return <LanguageBadge language="TypeScript" icon="devicon:typescript" />;
}`,
    notes: [
      "The icon is decorative (aria-hidden) and resolved at runtime by @iconify/react.",
      "Brand SVG colors are data color only; they do not become action or focus colors.",
    ],
  },
  {
    slug: "repo-placeholder",
    name: "RepoPlaceholder",
    category: "Feedback",
    summary:
      "Faceted placeholder card for empty, loading, and error repository states. Errors state the failure and offer a retry action.",
    exports: ["RepoPlaceholder", "RepoPlaceholderProps"],
    props: [
      {
        name: "variant",
        type: '"empty" | "loading" | "error"',
        defaultValue: '"empty"',
        description: "Selects the skeleton, empty message, or explicit error with retry button.",
      },
      {
        name: "label",
        type: "string",
        description: "Message shown in the empty or error state, or the aria-label while loading.",
      },
      {
        name: "onRetry",
        type: "() => void",
        description: "Rendered as the Try again button in the error variant when provided.",
      },
      {
        name: "className",
        type: "string",
        description: "Additional classes merged with cn().",
      },
    ],
    usage: `import { RepoPlaceholder } from "@/components/ui/repo-placeholder";

export function Example() {
  return (
    <RepoPlaceholder
      variant="error"
      label="Failed to load pinned repositories"
      onRetry={() => window.location.reload()}
    />
  );
}`,
    notes: [
      "Loading bars mirror the real card geometry and never invent repository numbers.",
      "The error variant uses role=\"alert\" with an explicit failure message and a retry control.",
    ],
  },
  {
    slug: "bottom-navbar",
    name: "BottomNavbar",
    category: "Navigation",
    summary:
      "Fixed mobile navigation bar with 44px minimum tap targets, safe-area inset, and a spring icon scale on active page change.",
    exports: ["BottomNavbar", "bottomNavbarVariants", "BottomNavbarItem", "BottomNavbarProps"],
    props: [
      {
        name: "items",
        type: "BottomNavbarItem[]",
        description: "Array of { href, label, icon } where icon is \"home\", \"about\", or \"contact\".",
      },
      {
        name: "activeIndex",
        type: "number",
        description: "Index of the current item; drives aria-current and the active icon animation.",
      },
      {
        name: "onItemClick",
        type: "(index: number, item: BottomNavbarItem) => void",
        description: "Called when an item is activated.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Bar height step (64px, 80px, 96px).",
      },
    ],
    usage: `import { BottomNavbar } from "@/components/ui/bottom-navbar";

export function Example() {
  return (
    <BottomNavbar
      items={[
        { href: "/", label: "Home", icon: "home" },
        { href: "/docs", label: "Docs", icon: "about" },
        { href: "/docs/tokens", label: "Tokens", icon: "contact" },
      ]}
      activeIndex={0}
      onItemClick={(index, item) => console.log(index, item.href)}
    />
  );
}`,
    notes: [
      "The nav is fixed to the bottom of the viewport; reserve bottom padding on the page content.",
      "The active icon spring (1 to 1.25 to 1 over 300ms) is disabled under prefers-reduced-motion: reduce.",
      "Icons are lucide-react components; labels provide the accessible name for each button.",
    ],
  },
];

export function getComponent(slug: string): ComponentDoc | undefined {
  return COMPONENTS.find((item) => item.slug === slug);
}
