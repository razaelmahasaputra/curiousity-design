import * as React from "react";
import { cn } from "@/lib/utils";

interface AvatarProps extends React.HTMLAttributes<HTMLImageElement> {
  src?: string;
  alt?: string;
  fallback?: string;
}

function Avatar({ src, alt, fallback, className, ...props }: AvatarProps) {
  return (
    <span className={cn("relative inline-block shrink-0", className)}>
      {src ? (
        <img
          src={src}
          alt={alt ?? ""}
          width={32}
          height={32}
          className={cn(
            "w-8 h-8 rounded-none object-cover border border-[var(--border)] bg-[var(--surface-muted)]",
            className,
          )}
          {...props}
        />
      ) : null}
      {!src && (
        <span
          className={cn(
            "flex items-center justify-center w-8 h-8 rounded-none border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-muted)] font-medium text-xs",
            className,
          )}
          aria-hidden="true"
        >
          {fallback ?? "?"}
        </span>
      )}
    </span>
  );
}

export { Avatar };
export type { AvatarProps };
