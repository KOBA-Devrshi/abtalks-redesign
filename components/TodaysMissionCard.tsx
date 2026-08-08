import Link from "next/link";
import { Clock, Zap } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Task, DaySubmission } from "@/types";

const difficultyTone = { Easy: "success", Medium: "warning", Hard: "danger" } as const;

export function TodaysMissionCard({
  task,
  submission,
}: {
  task: Task;
  submission?: DaySubmission;
}) {
  const checklist = [
    { label: "Watch lesson", done: true },
    { label: "Build it", done: !!submission?.github.url },
    { label: "Commit", done: !!submission?.github.url },
    { label: "LinkedIn post", done: !!submission?.linkedin.url },
    { label: "Reflection", done: !!submission?.reflectionAnswer },
  ];

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-text-muted">
            Today&apos;s Mission · Day {task.day}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-white">{task.title}</h3>
        </div>
        <Badge tone={difficultyTone[task.difficulty]}>{task.difficulty}</Badge>
      </div>

      <div className="mt-3 flex items-center gap-4 text-xs text-text-secondary">
        <span className="flex items-center gap-1.5">
          <Clock size={13} /> {task.estimatedTime}
        </span>
        <span className="flex items-center gap-1.5">
          <Zap size={13} className="text-warning" /> +{task.xp} XP
        </span>
      </div>

      <ul className="mt-4 space-y-2">
        {checklist.map((item) => (
          <li key={item.label} className="flex items-center gap-2.5 text-sm">
            <span
              className={`flex h-4 w-4 items-center justify-center rounded-full border text-[10px] ${
                item.done
                  ? "border-success bg-success/20 text-success"
                  : "border-border text-transparent"
              }`}
            >
              ✓
            </span>
            <span className={item.done ? "text-text-secondary line-through" : "text-white"}>
              {item.label}
            </span>
          </li>
        ))}
      </ul>

      <Link href={`/day/${task.day}`} className="mt-5 block">
        <Button className="w-full">
          {submission?.status === "complete" ? "Review Day" : "Continue Mission"}
        </Button>
      </Link>
    </Card>
  );
}
