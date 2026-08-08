"use client";

import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";
import type { Achievement } from "@/types";
import { Lock } from "lucide-react";

export function AchievementsRow({ achievements }: { achievements: Achievement[] }) {
  const hasAny = achievements.some((a) => a.unlocked);

  if (!hasAny) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border py-8 text-center">
        <Icons.Trophy className="text-text-muted" size={22} />
        <p className="text-sm text-text-secondary">
          No achievements yet — submit Day 1 to unlock your first badge.
        </p>
      </div>
    );
  }

  return (
    <div className="flex gap-3 overflow-x-auto pb-1">
      {achievements.map((a) => {
        const Icon = (Icons as any)[a.icon] ?? Icons.Award;
        return (
          <div
            key={a.id}
            title={a.description}
            className={cn(
              "flex w-24 shrink-0 flex-col items-center gap-2 rounded-2xl border p-3 text-center",
              a.unlocked
                ? "border-primary/25 bg-primary/[0.06]"
                : "border-border bg-white/[0.02] opacity-50"
            )}
          >
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full",
                a.unlocked ? "bg-primary/15 text-primary" : "bg-white/5 text-text-muted"
              )}
            >
              {a.unlocked ? <Icon size={18} /> : <Lock size={16} />}
            </div>
            <span className="text-[11px] font-medium leading-tight text-text-secondary">
              {a.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
