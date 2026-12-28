import * as React from "react";
import { cn } from "@/lib/utils";

interface DialogProps extends React.DialogHTMLAttributes<HTMLDialogElement> {}

function Dialog({ className, children, ...props }: DialogProps) {
  return (
    <dialog
      className={cn(
        // Curiosity Design: floating panel, square corners, glass low-dose,
        // solid --surface fallback on small screens handled by index.css.
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-[var(--glass-bg)] p-6 shadow-lg duration-200 focus-visible:outline-none sm:rounded-none",
        className,
      )}
      {...props}
    >
      <div className="bg-[var(--bg)] p-6">{children}</div>
    </dialog>
  );
}

interface DialogTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}
function DialogTrigger({ children, ...props }: DialogTriggerProps) {
  return <button {...props}>{children}</button>;
}

interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {}
function DialogContent({ className, children, ...props }: DialogContentProps) {
  return (
    <div className={cn("flex flex-col gap-4", className)} {...props}>
      {children}
    </div>
  );
}

interface DialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}
function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return <div className={cn("grid gap-1.5", className)} {...props} />;
}

interface DialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {}
function DialogFooter({ className, ...props }: DialogFooterProps) {
  return (
    <div
      className={cn("mt-4 flex flex-row-reverse gap-2", className)}
      {...props}
    />
  );
}

interface DialogTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}
function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <h2
      className={cn(
        "text-lg font-semibold leading-none tracking-tight",
        className,
      )}
      {...props}
    />
  );
}

interface DialogDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}
function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <p
      className={cn("text-sm text-[var(--text-secondary)]", className)}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};

export type {
  DialogProps,
  DialogTriggerProps,
  DialogContentProps,
  DialogHeaderProps,
  DialogFooterProps,
  DialogTitleProps,
  DialogDescriptionProps,
};
