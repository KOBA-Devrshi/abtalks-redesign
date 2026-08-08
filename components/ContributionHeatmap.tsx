"use client";

import { cn } from "@/lib/utils";

type Cell = { day: number; status: "complete" | "partial" | "missed" | "upcoming" | "pending" };

const statusClass: Record<Cell["status"], string> = {
  complete: "bg-success",
  partial: "bg-warning",
  missed: "bg-danger/60",
  upcoming: "bg-white/[0.06]",
  pending: "bg-white/[0.06]",
};

const statusLabel: Record<Cell["status"], string> = {
  complete: "Both submitted",
  partial: "Partially submitted",
  missed: "Missed",
  upcoming: "Not yet reached",
  pending: "Not yet reached",
};

export function ContributionHeatmap({ cells }: { cells: Cell[] }) {
  const weeks: Cell[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  return (
    <div className="overflow-x-auto pb-1">
      <div className="flex gap-1.5" style={{ width: "max-content" }}>
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1.5">
            {week.map((cell) => (
              <div
                key={cell.day}
                title={`Day ${cell.day} · ${statusLabel[cell.status]}`}
                className={cn(
                  "h-3.5 w-3.5 rounded-[3px] transition-transform hover:scale-125",
                  statusClass[cell.status]
                )}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3 text-[11px] text-text-muted">
        <LegendDot className="bg-success" label="Done" />
        <LegendDot className="bg-warning" label="Partial" />
        <LegendDot className="bg-danger/60" label="Missed" />
        <LegendDot className="bg-white/[0.06]" label="Upcoming" />
      </div>
    </div>
  );
}

function LegendDot({ className, label }: { className: string; label: string }) {
  return (
    <span className="flex items-center gap-1">
      <span className={cn("h-2.5 w-2.5 rounded-[2px]", className)} />
      {label}
    </span>
  );
}
