import { useState } from "react";
import { Avatar } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { BottomNavbar } from "./ui/bottom-navbar";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { LanguageBadge } from "./ui/language-badge";
import { Link } from "./ui/link";
import { RepoPlaceholder } from "./ui/repo-placeholder";
import { Separator } from "./ui/separator";
import { Skeleton } from "./ui/skeleton";

function ControlRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <div
      role="group"
      aria-labelledby={`control-row-${label.toLowerCase().replace(/\s+/g, '-')}`}
      className="flex flex-wrap items-center gap-2"
    >
      <span
        id={`control-row-${label.toLowerCase().replace(/\s+/g, '-')}`}
        className="text-xs font-semibold text-[var(--text-muted)] mr-1"
      >
        {label}
      </span>
      {options.map((option) => {
        const active = option === value;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option)}
            className={`min-h-11 sm:min-h-8 rounded-none border px-3 text-xs font-medium transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus)] focus-visible:outline-offset-2 ${
              active
                ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-fg)]"
                : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

function ButtonDemo() {
  const [variant, setVariant] = useState("default");
  const [size, setSize] = useState("default");
  const [disabled, setDisabled] = useState(false);
  const [clicks, setClicks] = useState(0);

  return (
    <div className="grid gap-6">
      <ControlRow
        label="variant"
        options={["default", "outline", "ghost"]}
        value={variant}
        onChange={setVariant}
      />
      <ControlRow
        label="size"
        options={["sm", "default", "lg", "icon"]}
        value={size}
        onChange={setSize}
      />
      <ControlRow
        label="state"
        options={["enabled", "disabled"]}
        value={disabled ? "disabled" : "enabled"}
        onChange={(next) => setDisabled(next === "disabled")}
      />
      <div className="flex flex-wrap items-center gap-3 border border-[var(--border)] bg-[var(--bg)] p-5 min-h-20">
        <Button
          variant={variant as "default" | "outline" | "ghost"}
          size={size as "sm" | "default" | "lg" | "icon"}
          disabled={disabled}
          onClick={() => setClicks((count) => count + 1)}
          aria-label={size === "icon" ? "Example icon button" : undefined}
        >
          {size === "icon" ? "+" : "Press me"}
        </Button>
        <span role="status" className="text-sm text-[var(--text-secondary)]">
          {clicks === 0 ? "No presses yet." : `Pressed ${clicks} time${clicks === 1 ? "" : "s"}.`}
        </span>
      </div>
    </div>
  );
}

function CardDemo() {
  return (
    <Card className="facet-cut relative max-w-md">
      <span aria-hidden="true" className="facet-edge" />
      <CardHeader>
        <CardTitle>Square facet surface</CardTitle>
        <CardDescription>Fox-facet cut on the top-right corner.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-[var(--text-secondary)]">
        Cards share the navy canvas with the page. The neutral border creates separation.
      </CardContent>
      <CardFooter>
        <Badge variant="accent">Layout</Badge>
      </CardFooter>
    </Card>
  );
}

function InputDemo() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [disabled, setDisabled] = useState(false);

  return (
    <div className="grid gap-4 max-w-md">
      <ControlRow
        label="state"
        options={["enabled", "disabled"]}
        value={disabled ? "disabled" : "enabled"}
        onChange={(next) => setDisabled(next === "disabled")}
      />
      <div className="grid gap-1.5">
        <label htmlFor="demo-name" className="text-sm font-medium">
          Name
        </label>
        <Input
          id="demo-name"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={disabled}
          className="min-h-11 sm:min-h-9"
        />
      </div>
      <div className="grid gap-1.5">
        <label htmlFor="demo-message" className="text-sm font-medium">
          Message
        </label>
        <Input
          id="demo-message"
          as="textarea"
          placeholder="Write a message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={disabled}
          className="min-h-24 py-2"
        />
      </div>
      <p className="text-xs text-[var(--text-muted)]" role="status">
        {name || message ? "Values are local to this live preview." : "Fields accept input and textarea modes."}
      </p>
    </div>
  );
}

function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="accent">Accent</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  );
}

function DialogDemo() {
  const getDialog = () =>
    document.getElementById("demo-dialog") as HTMLDialogElement | null;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <DialogTrigger
        onClick={() => getDialog()?.showModal()}
        className="min-h-11 sm:min-h-9 rounded-none border border-[var(--border)] bg-[var(--surface-muted)] px-4 text-sm font-medium text-[var(--text-primary)] cursor-pointer hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-[var(--focus)] focus-visible:outline-offset-2"
      >
        Open dialog
      </DialogTrigger>
      <span className="text-sm text-[var(--text-secondary)]">
        Native dialog, Escape closes it.
      </span>
      <Dialog id="demo-dialog" aria-labelledby="demo-dialog-title" aria-describedby="demo-dialog-description">
        <DialogContent>
          <DialogHeader>
            <DialogTitle id="demo-dialog-title">Dialog title</DialogTitle>
            <DialogDescription id="demo-dialog-description">
              Floating panel with a square inner surface and low-dose glass frame.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button size="sm" onClick={() => getDialog()?.close()} className="min-h-11 sm:min-h-8">
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar fallback="RF" />
      <Avatar fallback="?" />
      <Avatar src={`${import.meta.env.BASE_URL}transparent.png`} alt="Curiosity Design brand mark" className="w-12 h-12" />
    </div>
  );
}

function SeparatorDemo() {
  return (
    <div className="grid gap-4 max-w-md">
      <p className="text-sm text-[var(--text-secondary)]">Above the divider</p>
      <Separator />
      <p className="text-sm text-[var(--text-secondary)]">Below the divider</p>
      <div className="flex h-10 items-center gap-4">
        <span className="text-sm">Left</span>
        <Separator orientation="vertical" />
        <span className="text-sm">Right</span>
      </div>
    </div>
  );
}

function LinkDemo() {
  return (
    <p className="text-sm text-[var(--text-secondary)]">
      Read the <Link href="/docs/tokens">design tokens</Link> or the{" "}
      <Link href="/docs">installation guide</Link>.
    </p>
  );
}

function SkeletonDemo() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="grid gap-4 max-w-md">
      <ControlRow
        label="state"
        options={["loading", "loaded"]}
        value={loading ? "loading" : "loaded"}
        onChange={(next) => setLoading(next === "loading")}
      />
      <div className="border border-[var(--border)] bg-[var(--bg)] p-5 min-h-28">
        {loading ? (
          <div role="status" aria-busy="true" aria-label="Loading example" className="grid gap-2">
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ) : (
          <div className="grid gap-2">
            <p className="m-0 text-base font-semibold">Content loaded</p>
            <p className="m-0 text-sm text-[var(--text-secondary)]">
              Skeleton bars mirror this geometry.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function LanguageBadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <LanguageBadge language="TypeScript" icon="devicon:typescript" />
      <LanguageBadge language="Rust" icon="devicon:rust" />
      <LanguageBadge language="Plain label" />
    </div>
  );
}

function RepoPlaceholderDemo() {
  const [variant, setVariant] = useState("empty");
  const [retries, setRetries] = useState(0);

  return (
    <div className="grid gap-4 max-w-md">
      <ControlRow
        label="variant"
        options={["empty", "loading", "error"]}
        value={variant}
        onChange={setVariant}
      />
      <RepoPlaceholder
        variant={variant as "empty" | "loading" | "error"}
        label={
          variant === "error"
            ? "The example request failed."
            : variant === "empty"
              ? "No repositories to show."
              : undefined
        }
        onRetry={() => setRetries((count) => count + 1)}
      />
      {retries > 0 ? (
        <p role="status" className="m-0 text-xs text-[var(--text-secondary)]">
          Retry pressed {retries} time{retries === 1 ? "" : "s"}.
        </p>
      ) : null}
    </div>
  );
}

function BottomNavbarDemo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = [
    { href: "#preview", label: "Home", icon: "home" as const },
    { href: "#preview", label: "About", icon: "about" as const },
    { href: "#preview", label: "Contact", icon: "contact" as const },
  ];

  return (
    <div className="grid gap-3 max-w-md">
      <p className="m-0 text-sm text-[var(--text-secondary)]">
        Active item: <strong>{items[activeIndex].label}</strong>. On the live site this component is fixed to the bottom of small screens.
      </p>
      <div className="border border-[var(--border)] bg-[var(--bg)]">
        <BottomNavbar
          items={items}
          activeIndex={activeIndex}
          onItemClick={(index) => setActiveIndex(index)}
          className="static bottom-auto left-auto right-auto z-auto w-full"
        />
      </div>
    </div>
  );
}

export function ComponentPreview({ slug }: { slug: string }) {
  switch (slug) {
    case "button":
      return <ButtonDemo />;
    case "card":
      return <CardDemo />;
    case "input":
      return <InputDemo />;
    case "badge":
      return <BadgeDemo />;
    case "dialog":
      return <DialogDemo />;
    case "avatar":
      return <AvatarDemo />;
    case "separator":
      return <SeparatorDemo />;
    case "link":
      return <LinkDemo />;
    case "skeleton":
      return <SkeletonDemo />;
    case "language-badge":
      return <LanguageBadgeDemo />;
    case "repo-placeholder":
      return <RepoPlaceholderDemo />;
    case "bottom-navbar":
      return <BottomNavbarDemo />;
    default:
      return null;
  }
}
