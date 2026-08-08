import Link from "next/link";
import {
  Github,
  Linkedin,
  Download,
  Share2,
  MapPin,
  GitCommitHorizontal,
  Trophy,
  Zap,
  Gauge,
  CalendarCheck2,
  UserPlus,
} from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ContributionHeatmap } from "@/components/ContributionHeatmap";
import { AchievementsRow } from "@/components/AchievementsRow";
import {
  student,
  challenge,
  achievements,
  commits,
  posts,
  getHeatmapCells,
} from "@/lib/data";
import { formatRelative } from "@/lib/utils";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const isKnownStudent = username === student.username;

  if (!isKnownStudent) {
    return <EmptyProfile username={username} />;
  }

  const cells = getHeatmapCells();
  const timelineDays = Array.from(
    new Set([...commits.map((c) => c.day), ...posts.map((p) => p.day)])
  )
    .sort((a, b) => b - a)
    .slice(0, 12);

  const stats = [
    { icon: Trophy, label: "Projects Built", value: student.totalDaysCompleted },
    { icon: CalendarCheck2, label: "Days Completed", value: `${student.totalDaysCompleted}/${challenge.totalDays}` },
    { icon: GitCommitHorizontal, label: "Commits", value: student.totalCommits },
    { icon: Linkedin, label: "Posts", value: student.totalPosts },
    { icon: Zap, label: "XP", value: student.xp },
    { icon: Gauge, label: "Portfolio Score", value: `${student.portfolioScore}/100` },
  ];

  return (
    <main className="min-h-screen bg-background pb-28">
      <AppHeader
        title="Portfolio Passport"
        backHref="/dashboard"
        right={
          <button
            aria-label="Share profile"
            className="flex h-9 w-9 items-center justify-center rounded-full text-text-secondary hover:bg-white/5 hover:text-white"
          >
            <Share2 size={16} />
          </button>
        }
      />

      <div className="mx-auto max-w-3xl space-y-5 px-4 pt-5">
        {/* Identity */}
        <Card className="p-5">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-xl font-bold text-primary">
              {student.avatarInitials}
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-lg font-bold text-white">{student.name}</h1>
              <p className="flex items-center gap-1 text-sm text-text-secondary">
                <MapPin size={12} /> {student.track}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge tone="primary">
                  Day {student.totalDaysCompleted}/{challenge.totalDays}
                </Badge>
                <Badge tone="success">🔥 {student.currentStreak}-day streak</Badge>
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary">{student.bio}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {student.skills.map((s) => (
              <Badge key={s}>{s}</Badge>
            ))}
          </div>

          <div className="mt-5 flex gap-2">
            <Button size="sm" variant="secondary" className="flex-1">
              <Download size={14} /> Resume
            </Button>
            <Button size="sm" variant="outline" className="flex-1">
              <Github size={14} /> GitHub
            </Button>
            <Button size="sm" variant="outline" className="flex-1">
              <Linkedin size={14} /> LinkedIn
            </Button>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {stats.map((s) => (
            <Card key={s.label} className="flex flex-col items-center gap-1.5 p-4 text-center">
              <s.icon size={16} className="text-primary" />
              <p className="text-base font-bold text-white">{s.value}</p>
              <p className="text-[10px] leading-tight text-text-muted">{s.label}</p>
            </Card>
          ))}
        </div>

        {/* Tech stack */}
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-white">Tech Stack</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {student.techStack.map((t) => (
              <Badge key={t} tone="default">
                {t}
              </Badge>
            ))}
          </div>
        </Card>

        {/* Heatmap */}
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-white">Contribution Heatmap</h3>
          <div className="mt-4">
            <ContributionHeatmap cells={cells} />
          </div>
        </Card>

        {/* Achievements */}
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-white">Achievements</h3>
          <div className="mt-4">
            <AchievementsRow achievements={achievements} />
          </div>
        </Card>

        {/* Timeline of proof */}
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-white">Proof of Work Timeline</h3>
          <ul className="mt-4 space-y-3">
            {timelineDays.map((day) => {
              const commit = commits.find((c) => c.day === day);
              const post = posts.find((p) => p.day === day);
              return (
                <li key={day} className="flex items-start gap-3 border-b border-border-subtle pb-3 last:border-0 last:pb-0">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-semibold text-primary">
                    {day}
                  </span>
                  <div className="min-w-0 flex-1">
                    {commit && (
                      <p className="truncate text-sm text-white">
                        <GitCommitHorizontal size={12} className="mr-1 inline text-text-muted" />
                        {commit.message}
                      </p>
                    )}
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-text-muted">
                      {commit && <span>{formatRelative(commit.timestamp)}</span>}
                      {post && (
                        <a href={post.url} className="flex items-center gap-1 text-primary">
                          <Linkedin size={11} /> View post
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      <BottomNav />
    </main>
  );
}

function EmptyProfile({ username }: { username: string }) {
  return (
    <main className="min-h-screen bg-background pb-28">
      <AppHeader title="Portfolio Passport" backHref="/dashboard" />
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 pt-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 text-text-muted">
          <UserPlus size={26} />
        </div>
        <h1 className="mt-5 text-lg font-bold text-white">
          @{username} hasn&apos;t started yet
        </h1>
        <p className="mt-2 max-w-xs text-sm text-text-secondary">
          Once they submit Day 1, their commits, posts, and achievements will show up here
          automatically — this page builds itself.
        </p>
        <Link href="/dashboard" className="mt-6">
          <Button size="sm">Go to Dashboard</Button>
        </Link>
      </div>
      <BottomNav />
    </main>
  );
}
