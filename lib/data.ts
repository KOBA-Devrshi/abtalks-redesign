import studentsRaw from "@/data/students.json";
import challengeRaw from "@/data/challenge.json";
import tasksRaw from "@/data/tasks.json";
import submissionsRaw from "@/data/submissions.json";
import commitsRaw from "@/data/commits.json";
import postsRaw from "@/data/posts.json";
import reflectionsRaw from "@/data/reflections.json";
import buddyRaw from "@/data/buddy.json";
import achievementsRaw from "@/data/achievements.json";
import portfolioRaw from "@/data/portfolio.json";

import type {
  Student,
  ChallengeMeta,
  Task,
  DaySubmission,
  CommitPreview,
  PostSubmission,
  Reflection,
  Buddy,
  Achievement,
} from "@/types";

export const student = studentsRaw as Student;
export const challenge = challengeRaw as ChallengeMeta;
export const tasks = tasksRaw as Task[];
export const submissions = submissionsRaw as DaySubmission[];
export const commits = commitsRaw as CommitPreview[];
export const posts = postsRaw as PostSubmission[];
export const reflections = reflectionsRaw as Reflection[];
export const buddy = buddyRaw as Buddy;
export const achievements = achievementsRaw as Achievement[];
export const portfolio = portfolioRaw as {
  username: string;
  projectsBuilt: number;
  daysCompleted: number;
  commits: number;
  posts: number;
  xp: number;
  portfolioScore: number;
};

export function getTaskForDay(day: number): Task | undefined {
  return tasks.find((t) => t.day === day);
}

export function getSubmissionForDay(day: number): DaySubmission | undefined {
  return submissions.find((s) => s.day === day);
}

export function getCommitForDay(day: number): CommitPreview | undefined {
  return commits.find((c) => c.day === day);
}

export function getTodaysTask(): Task {
  return getTaskForDay(challenge.currentDay) ?? tasks[0];
}

/** Heatmap-ready cells for days 1..totalDays, using submission status where known. */
export function getHeatmapCells() {
  return Array.from({ length: challenge.totalDays }, (_, i) => {
    const day = i + 1;
    const sub = getSubmissionForDay(day);
    return { day, status: sub?.status ?? ("upcoming" as const) };
  });
}
