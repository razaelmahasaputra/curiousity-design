import { useState } from "react";
import { Button } from "./ui/button";

interface CodeBlockProps {
  code: string;
  label?: string;
  singleLine?: boolean;
}

export function CodeBlock({ code, label, singleLine = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="border border-[var(--border)] bg-[var(--surface-muted)]">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-3 py-2">
        <span className="text-xs font-semibold text-[var(--text-secondary)]">
          {label ?? "Code"}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={copy}
          aria-label={`Copy ${label ?? "code"}`}
          className="min-h-11 sm:min-h-8"
        >
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      <div
        className={singleLine ? "overflow-x-auto px-3 py-3" : "overflow-x-auto p-4"}
      >
        <pre className="m-0 font-mono text-[13px] leading-relaxed text-[var(--text-primary)] whitespace-pre">
          <code>{code}</code>
        </pre>
      </div>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </div>
  );
}
