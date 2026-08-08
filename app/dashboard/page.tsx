"use client";

import { useMemo, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/BottomNav";
import { StreakRing } from "@/components/ui/StreakRing";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Card } from "@/components/ui/Card";
import { TodaysMissionCard } from "@/components/TodaysMissionCard";
import { PortfolioPassportCard } from "@/components/PortfolioPassportCard";
import { ContributionHeatmap } from "@/components/ContributionHeatmap";
import { AchievementsRow } from "@/components/AchievementsRow";
import { BuddyCard } from "@/components/BuddyCard";
import { BurnoutBanner } from "@/components/BurnoutBanner";
import { EdgeCaseSwitcher, DemoMode } from "@/components/EdgeCaseSwitcher";
import {
  student,
  challenge,
  buddy,
  achievements,
  getTodaysTask,
  getSubmissionForDay,
  getHeatmapCells,
} from "@/lib/data";
import { isBurnoutZone, cn } from "@/lib/utils";
import { Github, Linkedin, BookOpen, IdCard } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const [mode, setMode] = useState<DemoMode>("current");

  const view = useMemo(() => {
    const baseTask = getTodaysTask();
    const baseSubmission = getSubmissionForDay(challenge.currentDay);
    const baseCells = getHeatmapCells();

    if (mode === "day1") {
      return {
        greeting: "Welcome, Devrshi 👋",
        streak: 0,
        currentDay: 1,
        totalDays: challenge.totalDays,
        task: { ...baseTask, day: 1, title: "Environment & Git Setup" },
        submission: undefined,
        cells: baseCells.map((c) => ({ ...c, status: "upcoming" as const })),
        achievements: achievements.map((a) => ({ ...a, unlocked: false, unlockedAtDay: null })),
        showBurnout: false,
        portfolioDays: 0,
      };
    }
    if (mode === "missed") {
      return {
        greeting: "Good Evening, Devrshi 👋",
        streak: 0,
        currentDay: 9,
        totalDays: challenge.totalDays,
        task: { ...baseTask, day: 9 },
        submission: { day: 9, status: "missed" as const, github: { url: null, submittedAt: null }, linkedin: { url: null, submittedAt: null }, reflectionAnswer: null },
        cells: baseCells.slice(0, 9),
        achievements: achievements.map((a) => (a.unlockedAtDay && a.unlockedAtDay <= 7 ? a : { ...a, unlocked: false, unlockedAtDay: null })),
        showBurnout: true,
        portfolioDays: 7,
      };
    }
    if (mode === "empty") {
      return {
        greeting: "Welcome, New Student 👋",
        streak: 0,
        currentDay: 1,
        totalDays: challenge.totalDays,
        task: { ...baseTask, day: 1 },
        submission: undefined,
        cells: baseCells.map((c) => ({ ...c, status: "upcoming" as const })),
        achievements: achievements.map((a) => ({ ...a, unlocked: false, unlockedAtDay: null })),
        showBurnout: false,
        portfolioDays: 0,
      };
    }
    return {
      greeting: "Good Evening, Devrshi 👋",
      streak: student.currentStreak,
      currentDay: challenge.currentDay,
      totalDays: challenge.totalDays,
      task: baseTask,
      submission: baseSubmission,
      cells: baseCells,
      achievements,
      showBurnout: isBurnoutZone(challenge.currentDay),
      portfolioDays: student.totalDaysCompleted,
    };
  }, [mode]);

  const pct = Math.round((view.currentDay / view.totalDays) * 100);

  return (
    <main className="min-h-screen bg-background pb-28">
      <AppHeader title="Dashboard" streak={view.streak} />

      <div className="mx-auto max-w-5xl space-y-5 px-4 pt-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-lg font-semibold text-white">{view.greeting}</p>
        </div>

        <EdgeCaseSwitcher mode={mode} onChange={setMode} />

        {/* Streak + progress */}
        <Card className="p-5">
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
            <StreakRing streak={view.streak} max={view.totalDays} />
            <div className="w-full">
              <div className="mb-1.5 flex items-baseline justify-between text-sm">
                <span className="font-medium text-white">Challenge Progress</span>
                <span className="text-text-secondary">
                  Day {view.currentDay} / {view.totalDays}
                </span>
              </div>
              <ProgressBar value={pct} />
              <p className="mt-1.5 text-xs text-text-muted">{pct}% complete</p>
            </div>
          </div>
        </Card>

        {view.showBurnout && <BurnoutBanner day={view.currentDay} />}

        <TodaysMissionCard task={view.task as any} submission={view.submission as any} />

        <PortfolioPassportCard
          username={student.username}
          daysCompleted={view.portfolioDays}
          totalDays={view.totalDays}
        />

        <BuddyCard buddy={buddy} />

        <Card className="p-5">
          <h3 className="text-sm font-semibold text-white">Contribution Graph</h3>
          <div className="mt-4">
            <ContributionHeatmap cells={view.cells} />
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">Achievements</h3>
            <Link href={`/profile/${student.username}`} className="text-xs text-primary">
              View all
            </Link>
          </div>
          <div className="mt-4">
            <AchievementsRow achievements={view.achievements as any} />
          </div>
        </Card>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-white">Quick Actions</h3>
          <div className="grid grid-cols-4 gap-3">
            <QuickAction icon={Github} label="GitHub" href="https://github.com" external />
            <QuickAction icon={Linkedin} label="LinkedIn" href="https://linkedin.com" external />
            <QuickAction icon={BookOpen} label="Resources" href="#" />
            <QuickAction icon={IdCard} label="Profile" href={`/profile/${student.username}`} />
          </div>
        </div>
      </div>

      <BottomNav />
    </main>
  );
}

function QuickAction({
  icon: Icon,
  label,
  href,
  external,
}: {
  icon: any;
  label: string;
  href: string;
  external?: boolean;
}) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card py-4 text-center hover:border-primary/30"
    >
      <Icon size={18} className="text-text-secondary" />
      <span className="text-[11px] font-medium text-text-secondary">{label}</span>
    </Link>
  );
}
