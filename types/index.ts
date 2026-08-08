export type SubmissionStatus = "pending" | "partial" | "complete" | "missed";

export interface Student {
  username: string;
  name: string;
  avatarInitials: string;
  track: string;
  bio: string;
  skills: string[];
  techStack: string[];
  joinedDay: number;
  currentStreak: number;
  longestStreak: number;
  totalDaysCompleted: number;
  totalCommits: number;
  totalPosts: number;
  xp: number;
  portfolioScore: number;
  resumeUrl: string | null;
}

export interface Buddy {
  username: string;
  name: string;
  avatarInitials: string;
  track: string;
  lastActivityDay: number;
  lastActivityLabel: string;
  cheered: boolean;
}

export interface Task {
  day: number;
  title: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
  estimatedTime: string;
  xp: number;
  brief: string;
  requirements: string[];
  bonus: string | null;
  resources: {
    video: string | null;
    docs: string | null;
    starterCode: string | null;
    hints: string[];
  };
}

export interface CommitPreview {
  day: number;
  message: string;
  linesAdded: number;
  linesRemoved: number;
  filesChanged: number;
  summary: string;
  url: string;
  timestamp: string;
}

export interface PostSubmission {
  day: number;
  url: string;
  timestamp: string;
}

export interface Reflection {
  day: number;
  prompt: string;
  answer: string;
}

export interface DaySubmission {
  day: number;
  status: SubmissionStatus;
  github: { url: string | null; submittedAt: string | null };
  linkedin: { url: string | null; submittedAt: string | null };
  reflectionAnswer: string | null;
}

export interface Achievement {
  id: string;
  label: string;
  description: string;
  icon: string;
  unlockedAtDay: number | null;
  unlocked: boolean;
}

export interface ChallengeMeta {
  totalDays: number;
  currentDay: number;
  track: string;
  startedLabel: string;
}
