"use client";

import Link from "next/link";
import { Flame, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export function AppHeader({
  title,
  backHref,
  streak,
  right,
}: {
  title: string;
  backHref?: string;
  streak?: number;
  right?: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <div className="flex items-center gap-3">
          {backHref && (
            <Link
              href={backHref}
              aria-label="Go back"
              className="flex h-9 w-9 items-center justify-center rounded-full text-text-secondary hover:bg-white/5 hover:text-white"
            >
              <ArrowLeft size={18} />
            </Link>
          )}
          <span className="text-[15px] font-semibold tracking-tight">{title}</span>
        </div>
        <div className="flex items-center gap-3">
          {typeof streak === "number" && (
            <div
              className={cn(
                "flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm font-semibold",
                streak > 0 ? "text-warning" : "text-text-muted"
              )}
            >
              <Flame size={14} fill={streak > 0 ? "#F59E0B" : "transparent"} />
              {streak}
            </div>
          )}
          {right}
        </div>
      </div>
    </header>
  );
}
