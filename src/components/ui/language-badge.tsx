import { cn } from "@/lib/utils";
import { Icon } from "@iconify/react";

// Standalone language badge: reusable di ProjectCard, AboutPage, atau halaman lain.
// Tidak ada radius (rounded-none), pakai variabel Curiosity Design, dan ikon
// dekoratif via Iconify (tidak mengubah warna karena brand SVG bukan kontras token).
interface LanguageBadgeProps {
  language: string;
  icon?: string;
  className?: string;
}

export function LanguageBadge({
  language,
  icon,
  className,
}: LanguageBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-none border px-2 py-0.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ease-out",
        "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-primary)]",
        className,
      )}
    >
      {icon ? (
        <Icon
          icon={icon}
          width={14}
          height={14}
          className="shrink-0 mr-1.5"
          aria-hidden="true"
        />
      ) : null}
      {language}
    </span>
  );
}

export type { LanguageBadgeProps };
