import { notFound } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Accordion } from "@/components/Accordion";
import { BurnoutBanner } from "@/components/BurnoutBanner";
import { SubmissionForm } from "@/components/SubmissionForm";
import { Clock, Zap, PlayCircle, FileText, Code2, Lightbulb } from "lucide-react";
import {
  challenge,
  getTaskForDay,
  getSubmissionForDay,
  getCommitForDay,
  student,
} from "@/lib/data";
import { isBurnoutZone } from "@/lib/utils";

const difficultyTone = { Easy: "success", Medium: "warning", Hard: "danger" } as const;

export default async function ChallengeDayPage({
  params,
}: {
  params: Promise<{ day: string }>;
}) {
  const { day: dayParam } = await params;
  const day = Number(dayParam);

  if (!Number.isFinite(day) || day < 1 || day > challenge.totalDays) {
    notFound();
  }

  const task = getTaskForDay(day);
  if (!task) notFound();

  const submission = getSubmissionForDay(day);
  const commit = getCommitForDay(day);
  const pct = Math.round((day / challenge.totalDays) * 100);

  return (
    <main className="min-h-screen bg-background pb-28">
      <AppHeader title={`Day ${day}`} backHref="/dashboard" streak={student.currentStreak} />

      <div className="mx-auto max-w-3xl space-y-5 px-4 pt-5">
        <div>
          <div className="mb-1.5 flex items-baseline justify-between text-sm">
            <span className="text-text-secondary">
              Day {day} / {challenge.totalDays}
            </span>
            <span className="font-semibold text-primary">{pct}%</span>
          </div>
          <ProgressBar value={pct} />
        </div>

        {isBurnoutZone(day) && <BurnoutBanner day={day} />}

        {submission?.status === "missed" && (
          <div className="rounded-2xl border border-danger/20 bg-danger/[0.06] p-4 text-sm">
            <p className="font-semibold text-danger">This day was missed.</p>
            <p className="mt-1 text-text-secondary">
              Your streak reset, but your progress didn&apos;t disappear — {student.totalDaysCompleted}{" "}
              other days are still on your Portfolio Passport. Pick today back up whenever you&apos;re ready.
            </p>
          </div>
        )}

        {/* Task */}
        <Card className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-text-muted">
                {task.category}
              </p>
              <h1 className="mt-1 text-xl font-bold text-white">{task.title}</h1>
            </div>
            <Badge tone={difficultyTone[task.difficulty]}>{task.difficulty}</Badge>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-text-secondary">{task.brief}</p>

          <div className="mt-4 flex items-center gap-4 text-xs text-text-secondary">
            <span className="flex items-center gap-1.5">
              <Clock size={13} /> {task.estimatedTime}
            </span>
            <span className="flex items-center gap-1.5">
              <Zap size={13} className="text-warning" /> +{task.xp} XP
            </span>
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
              Requirements
            </p>
            <ul className="mt-2 space-y-1.5">
              {task.requirements.map((r) => (
                <li key={r} className="flex items-start gap-2 text-sm text-white">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  {r}
                </li>
              ))}
            </ul>
            {task.bonus && (
              <p className="mt-3 text-sm text-text-secondary">
                <span className="font-medium text-primary">Bonus —</span> {task.bonus}
              </p>
            )}
          </div>
        </Card>

        {/* Resources */}
        <Card className="p-5">
          <p className="mb-1 text-sm font-semibold text-white">Resources</p>
          <Accordion
            items={[
              {
                label: "Video Lesson",
                content: (
                  <a href={task.resources.video ?? "#"} className="flex items-center gap-2 text-primary">
                    <PlayCircle size={15} /> Watch the Day {day} walkthrough
                  </a>
                ),
              },
              {
                label: "Docs",
                content: (
                  <a href={task.resources.docs ?? "#"} className="flex items-center gap-2 text-primary">
                    <FileText size={15} /> Read the reference docs
                  </a>
                ),
              },
              {
                label: "Starter Code",
                content: task.resources.starterCode ? (
                  <a href={task.resources.starterCode} className="flex items-center gap-2 text-primary">
                    <Code2 size={15} /> Clone the starter repo
                  </a>
                ) : (
                  <span className="text-text-muted">No starter code for this task — build from scratch.</span>
                ),
              },
              {
                label: "Hints",
                content: (
                  <ul className="space-y-1.5">
                    {task.resources.hints.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Lightbulb size={13} className="mt-0.5 shrink-0 text-warning" /> {h}
                      </li>
                    ))}
                  </ul>
                ),
              },
            ]}
          />
        </Card>

        {/* Submission */}
        <div>
          <p className="mb-3 text-sm font-semibold text-white">Submit Proof of Work</p>
          <SubmissionForm
            day={day}
            initialGithubUrl={submission?.github.url ?? null}
            initialLinkedinUrl={submission?.linkedin.url ?? null}
            initialReflection={submission?.reflectionAnswer ?? null}
            initialCommit={commit}
          />
        </div>
      </div>

      <BottomNav />
    </main>
  );
}
