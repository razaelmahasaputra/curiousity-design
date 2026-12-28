import * as React from "react";
import { cn } from "@/lib/utils";
import { prefixPath } from "../../lib/router";

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {}

function Link({ href, className, ...props }: LinkProps) {
  const displayHref =
    typeof href === "string" && href.startsWith("/") && !href.startsWith("//")
      ? prefixPath(href)
      : href;

  return (
    <a
      className={cn(
        // Curiosity Design: inline link, favicon-blue accent, no underline by
        // default (underline on hover), focus-visible ring for keyboard.
        "inline-flex items-center cursor-pointer transition-colors duration-150 ease-out text-[var(--accent)] hover:text-[var(--focus)] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--focus)] focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      href={displayHref}
      {...props}
    />
  );
}

export { Link };
export type { LinkProps };
