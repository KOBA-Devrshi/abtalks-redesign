"use client";

import { cn } from "@/lib/utils";

export type DemoMode = "current" | "day1" | "missed" | "empty";

const options: { value: DemoMode; label: string }[] = [
  { value: "current", label: "Live" },
  { value: "day1", label: "Day 1" },
  { value: "missed", label: "Missed Day" },
  { value: "empty", label: "Empty Profile" },
];

export function EdgeCaseSwitcher({
  mode,
  onChange,
}: {
  mode: DemoMode;
  onChange: (m: DemoMode) => void;
}) {
  return (
    <div className="flex items-center gap-1 overflow-x-auto rounded-full border border-border bg-white/[0.02] p-1">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
            mode === o.value
              ? "bg-primary text-white"
              : "text-text-muted hover:text-text-secondary"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
