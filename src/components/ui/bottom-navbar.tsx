import * as React from "react";
import { prefixPath } from "../../lib/router";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Home, User, Mail, type LucideProps } from "lucide-react";

const ICONS: Record<string, React.ComponentType<LucideProps>> = {
  home: Home,
  about: User,
  contact: Mail,
};

interface BottomNavbarItem {
  href: string;
  label: string;
  icon: keyof typeof ICONS;
}

interface BottomNavbarProps
  extends
    VariantProps<typeof bottomNavbarVariants>,
    React.HTMLAttributes<HTMLElement> {
  items: BottomNavbarItem[];
  activeIndex: number;
  onItemClick: (index: number, item: BottomNavbarItem) => void;
}

const bottomNavbarVariants = cva(
  // Curiosity Design: fixed bottom, navy canvas, square corners (no radius),
  // top border separates from content, safe-area inset for mobile browser chrome.
  "fixed bottom-0 left-0 right-0 z-40 bg-[var(--bg)] border-t border-[var(--border)] px-2 pb-[env(safe-area-inset-bottom)] pt-1.5 flex items-center justify-around",
  {
    variants: {
      size: {
        sm: "h-16 gap-1",
        md: "h-20 gap-2",
        lg: "h-24 gap-3",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

const BottomNavbarItem = ({
  item,
  index,
  activeIndex,
  onItemClick,
}: {
  item: BottomNavbarItem;
  index: number;
  activeIndex: number;
  onItemClick: BottomNavbarProps["onItemClick"];
}) => {
  const Icon = ICONS[item.icon];
  const isActive = activeIndex === index;

  return (
    <a
      href={prefixPath(item.href)}
      onClick={(e) => {
        e.preventDefault();
        onItemClick(index, item);
      }}
      aria-current={isActive ? "page" : undefined}
      aria-label={item.label}
      data-active={isActive}
      className={cn(
        "flex flex-col items-center justify-center gap-0.5 px-2 py-1.5 rounded-none min-w-[44px] min-h-[44px] cursor-pointer transition-colors duration-150 ease-out disabled:pointer-events-none disabled:opacity-50 press-bounce focus-visible:outline-2 focus-visible:outline-[var(--focus)] focus-visible:outline-offset-2",
        isActive ? "text-[var(--accent)]" : "text-[var(--text-secondary)]",
      )}
    >
      <Icon
        className={cn(
          "bottom-navbar-icon w-5 h-5 shrink-0 transition-all duration-200 ease-out",
          isActive ? "text-[var(--accent)]" : "text-[var(--text-secondary)]",
        )}
        aria-hidden="true"
      />
      <span
        className={cn(
          "text-[10px] leading-none font-medium transition-colors duration-150 ease-out",
          isActive
            ? "font-semibold text-[var(--accent)]"
            : "font-normal text-[var(--text-secondary)]",
        )}
      >
        {item.label}
      </span>
    </a>
  );
};

function BottomNavbar({
  items,
  activeIndex,
  onItemClick,
  className,
  size = "md",
  ...props
}: BottomNavbarProps) {
  return (
    <nav
      {...props}
      className={cn(bottomNavbarVariants({ size }), className)}
      aria-label="Bottom navigation"
    >
      {items.map((item, index) => (
        <BottomNavbarItem
          key={item.href}
          item={item}
          index={index}
          activeIndex={activeIndex}
          onItemClick={onItemClick}
        />
      ))}
    </nav>
  );
}

export { BottomNavbar, bottomNavbarVariants };
export type { BottomNavbarItem, BottomNavbarProps };
