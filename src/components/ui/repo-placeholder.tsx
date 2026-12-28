import { cn } from "@/lib/utils";
import { Skeleton } from "./skeleton";

// Placeholder standalone untuk state repo: empty, loading, atau error.
// Digunakan saat data GitHub belum tersedia, kosong, atau gagal dimuat.
// Tidak ada radius (rounded-none), pakai variabel Curiosity Design, dan
// skeleton-bar untuk animasi pending.
interface RepoPlaceholderProps {
  variant?: "empty" | "loading" | "error";
  label?: string;
  onRetry?: () => void;
  className?: string;
}

export function RepoPlaceholder({
  variant = "empty",
  label,
  onRetry,
  className,
}: RepoPlaceholderProps) {
  const isLoading = variant === "loading";
  const isError = variant === "error";
  const isEmpty = variant === "empty";

  return (
    <div
      className={cn(
        "glass-panel facet-cut relative rounded-none p-5 flex flex-col h-full",
        className,
      )}
    >
      <span aria-hidden="true" className="facet-edge" />

      {/* Loading state: skeleton bars mirror real card geometry. */}
      {isLoading ? (
        <div
          role="status"
          aria-busy={true}
          aria-label={label ?? "Loading repository"}
        >
          <div className="flex items-start justify-between gap-3">
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-4 w-10 shrink-0" />
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <Skeleton className="flex items-center gap-1.5">
              <Skeleton className="h-4 w-4 rounded-none" />
              <Skeleton className="h-3 w-20" />
            </Skeleton>
            <Skeleton className="h-[22px] w-24 rounded-none" />
          </div>
          <div className="mt-3 flex-grow flex flex-col gap-1.5">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-3/4" />
          </div>
          <div className="mt-4 pt-1">
            <Skeleton className="h-[38px] w-full rounded-none" />
          </div>
        </div>
      ) : null}

      {/* Empty state: honest, never resembles data (no invented numbers). */}
      {isEmpty ? (
        <div
          role="status"
          aria-label={label ?? "No repositories"}
          className="flex flex-col items-center justify-center py-16 text-center"
        >
          <p className="text-sm text-[var(--text-secondary)]">
            {label ?? "No repositories to show."}
          </p>
        </div>
      ) : null}

      {/* Error state: playful tone but explicit failure + retry action. */}
      {isError ? (
        <div role="alert" aria-label={label ?? "Failed to load repository"}>
          <p className="text-sm text-[var(--text-secondary)] mb-4">
            {label ?? "The fox couldn't load the repository."}
          </p>
          {onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center justify-center gap-2 rounded-none border border-[var(--accent-solid)] bg-[var(--accent-solid)] px-4 py-2 text-sm font-semibold text-[var(--accent-fg)] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-[var(--focus)] focus-visible:outline-offset-2 cursor-pointer press-bounce"
              aria-label="Retry loading repository"
            >
              <span aria-hidden="true" className="facet-edge-sm" />
              Try again
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export type { RepoPlaceholderProps };
