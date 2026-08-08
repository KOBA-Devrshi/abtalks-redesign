import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
fs.mkdirSync(DATA_DIR, { recursive: true });

const write = (name, obj) =>
  fs.writeFileSync(path.join(DATA_DIR, name), JSON.stringify(obj, null, 2) + "\n");

// ---------- Student ----------
const student = {
  username: "devrshi",
  name: "Devrshi Rane",
  avatarInitials: "DR",
  track: "Full Stack Web Development",
  bio: "Third-year engineering student building in public for 60 days. Currently deep in auth systems, APIs, and shipping something small every night.",
  skills: ["React", "Node.js", "TypeScript", "PostgreSQL", "System Design"],
  techStack: ["Next.js", "TailwindCSS", "Express", "MongoDB", "Docker", "Git"],
  joinedDay: 1,
  currentStreak: 18,
  longestStreak: 18,
  totalDaysCompleted: 17,
  totalCommits: 18,
  totalPosts: 16,
  xp: 720,
  portfolioScore: 82,
  resumeUrl: "/resume-devrshi.pdf",
};
write("students.json", student);

// ---------- Challenge meta ----------
write("challenge.json", {
  totalDays: 60,
  currentDay: 18,
  track: "Full Stack Web Development",
  startedLabel: "12 Jul 2026",
});

// ---------- Tasks (60 days) ----------
const taskBank = [
  { title: "Environment & Git Setup", category: "Foundations", difficulty: "Easy", brief: "Set up your dev environment, initialize a Git repo, and push your first commit.", requirements: ["Install Node.js & Git", "Create a GitHub repo", "Push an initial commit", "Write a README"] },
  { title: "Build a Responsive Landing Page", category: "Frontend", difficulty: "Easy", brief: "Ship a single responsive landing page using semantic HTML and flexbox/grid.", requirements: ["Hero section", "Mobile-first layout", "One CTA button", "Deploy to a static host"] },
  { title: "Component-Driven UI", category: "Frontend", difficulty: "Easy", brief: "Break your landing page into reusable components.", requirements: ["3+ reusable components", "Props-driven variants", "No duplicated markup"] },
  { title: "State Management Basics", category: "Frontend", difficulty: "Medium", brief: "Add interactivity with local component state.", requirements: ["useState-driven counter or form", "Controlled inputs", "Basic validation"] },
  { title: "REST API Fundamentals", category: "Backend", difficulty: "Medium", brief: "Stand up a minimal REST API with two endpoints.", requirements: ["GET endpoint", "POST endpoint", "JSON responses", "Basic error handling"] },
  { title: "Connect Frontend to API", category: "Full Stack", difficulty: "Medium", brief: "Fetch data from your API and render it in the UI.", requirements: ["fetch/axios call", "Loading state", "Error state", "Empty state"] },
  { title: "Database Schema Design", category: "Backend", difficulty: "Medium", brief: "Design and implement a normalized schema for your project domain.", requirements: ["ER diagram", "At least 3 related tables", "Seed script"] },
  { title: "CRUD Operations", category: "Backend", difficulty: "Medium", brief: "Implement full create, read, update, delete for one resource.", requirements: ["Create", "Read (list + detail)", "Update", "Delete"] },
  { title: "Form Validation & UX", category: "Frontend", difficulty: "Easy", brief: "Add real-time validation and helpful error messaging to a form.", requirements: ["Inline validation", "Disabled submit until valid", "Accessible error text"] },
  { title: "Authentication System", category: "Full Stack", difficulty: "Medium", brief: "Build login, signup, and logout flows.", requirements: ["Login", "Signup", "Logout"], bonus: "Bonus: add JWT-based session handling" },
  { title: "Protected Routes", category: "Full Stack", difficulty: "Medium", brief: "Restrict certain pages to authenticated users only.", requirements: ["Auth guard/middleware", "Redirect on unauthorized access", "Persisted session"] },
  { title: "File Uploads", category: "Backend", difficulty: "Medium", brief: "Allow users to upload and preview an image.", requirements: ["Upload endpoint", "Client-side preview", "File size/type validation"] },
  { title: "Search & Filtering", category: "Full Stack", difficulty: "Medium", brief: "Add search and filter controls over a list view.", requirements: ["Debounced search input", "At least one filter", "Empty-results state"] },
  { title: "Pagination", category: "Full Stack", difficulty: "Easy", brief: "Paginate a long list of records from the API.", requirements: ["Page controls", "Server-side or client-side paging", "Loading indicator"] },
  { title: "Responsive Data Tables", category: "Frontend", difficulty: "Medium", brief: "Build a data table that degrades gracefully on mobile.", requirements: ["Sortable columns", "Mobile card fallback", "Sticky header"] },
  { title: "Dark Mode Toggle", category: "Frontend", difficulty: "Easy", brief: "Implement a persisted light/dark theme toggle.", requirements: ["Toggle control", "Persisted preference", "No flash of wrong theme"] },
  { title: "Notifications System", category: "Full Stack", difficulty: "Medium", brief: "Add toast notifications for key user actions.", requirements: ["Success toast", "Error toast", "Auto-dismiss"] },
  { title: "Testing Fundamentals", category: "Quality", difficulty: "Medium", brief: "Write unit tests for your core business logic.", requirements: ["3+ unit tests", "One edge case test", "Test script in package.json"] },
  { title: "API Rate Limiting", category: "Backend", difficulty: "Hard", brief: "Add basic rate limiting middleware to protect an endpoint.", requirements: ["Per-IP limit", "429 response on breach", "Configurable window"] },
  { title: "Caching Strategy", category: "Backend", difficulty: "Hard", brief: "Introduce a caching layer for a slow endpoint.", requirements: ["Cache read path", "Cache invalidation", "Measured latency improvement"] },
];

const extraTitles = [
  "WebSocket Live Updates", "Dockerize Your App", "CI Pipeline Setup", "Error Boundary & Logging",
  "Accessibility Pass", "Performance Audit", "SEO Basics", "Email Notifications",
  "Payment Integration (Mock)", "Admin-Only Views", "Role-Based Access Control", "Data Export (CSV)",
  "Infinite Scroll", "Drag & Drop UI", "Animations with Motion", "Multi-step Form Wizard",
  "Webhooks", "Background Jobs", "Rate-Limited Login Attempts", "Audit Logging",
  "Feature Flags", "A/B Test Harness", "GraphQL Basics", "Microservice Split",
  "Load Testing", "Security Headers Audit", "Refactor Sprint", "Documentation Day",
  "Open Source Contribution", "Capstone Planning", "Capstone: Core Build", "Capstone: Polish",
  "Capstone: Testing", "Capstone: Deploy", "Mock Interview Prep", "Resume Project Writeup",
  "Portfolio Site Polish", "LinkedIn Profile Audit", "System Design Case Study", "Final Demo Day",
];

function buildTask(day) {
  const base = taskBank[(day - 1) % taskBank.length];
  const isExtra = day > taskBank.length;
  const title = isExtra ? extraTitles[(day - taskBank.length - 1) % extraTitles.length] : base.title;
  const difficulty = day > 40 ? "Hard" : day > 15 ? "Medium" : base.difficulty;
  return {
    day,
    title,
    category: base.category,
    difficulty,
    estimatedTime: difficulty === "Hard" ? "3 hrs" : difficulty === "Medium" ? "2 hrs" : "1 hr",
    xp: difficulty === "Hard" ? 60 : difficulty === "Medium" ? 40 : 25,
    brief: base.brief,
    requirements: base.requirements,
    bonus: base.bonus || null,
    resources: {
      video: `https://abtalks.dev/lessons/day-${day}`,
      docs: `https://abtalks.dev/docs/day-${day}`,
      starterCode: day % 3 === 0 ? `https://github.com/abtalks/starters/day-${day}` : null,
      hints: [
        "Break the task into the smallest shippable piece first.",
        "Commit early — even a scaffold counts as progress.",
      ],
    },
  };
}

const tasks = Array.from({ length: 60 }, (_, i) => buildTask(i + 1));

// Day 12 is the spec's own worked example — pin it exactly to that brief.
tasks[11] = {
  day: 12,
  title: "Authentication System",
  category: "Full Stack",
  difficulty: "Medium",
  estimatedTime: "2 hrs",
  xp: 40,
  brief:
    "Build a working authentication flow for your project — a student should be able to create an account, log in, and log out.",
  requirements: ["Login", "Signup", "Logout"],
  bonus: "Bonus: add JWT-based session handling",
  resources: {
    video: "https://abtalks.dev/lessons/day-12",
    docs: "https://abtalks.dev/docs/day-12",
    starterCode: "https://github.com/abtalks/starters/day-12",
    hints: [
      "Break the task into the smallest shippable piece first.",
      "Commit early — even a scaffold counts as progress.",
    ],
  },
};

write("tasks.json", tasks);

// ---------- Submissions (days 1-17 complete, day 12 special "partial", day 8 missed) ----------
const commitMessages = [
  "Initial project scaffold", "Add responsive hero layout", "Extract Button and Card components",
  "Wire up controlled form state", "Add /api/tasks GET and POST routes", "Fetch and render task list",
  "Design users/tasks schema + seed", "Implement full CRUD for tasks", "Add inline form validation",
  "Implement JWT authentication", "Add auth middleware for protected routes", "Add avatar upload endpoint",
  "Add debounced search + track filter", "Add pagination to task list", "Make data table responsive",
  "Add persisted dark mode toggle", "Wire up toast notification system", "Add unit tests for auth utils",
];

const days = [];
for (let day = 1; day <= 18; day++) {
  let status = "complete";
  if (day === 8) status = "missed";
  if (day === 12) status = "partial";
  if (day === 18) status = "partial"; // today, in progress

  const github =
    status === "missed"
      ? { url: null, submittedAt: null }
      : {
          url: `https://github.com/devrshi/abtalks-journey/commit/${(day * 9973).toString(16)}`,
          submittedAt: `2026-0${day < 22 ? "7" : "8"}-${String(11 + day).padStart(2, "0")}T23:1${day % 6}:00+05:30`,
        };

  const linkedin =
    status === "complete"
      ? {
          url: `https://linkedin.com/posts/devrshi_abtalks-day${day}-activity`,
          submittedAt: `2026-0${day < 22 ? "7" : "8"}-${String(11 + day).padStart(2, "0")}T23:4${day % 6}:00+05:30`,
        }
      : { url: null, submittedAt: null };

  days.push({
    day,
    status,
    github,
    linkedin,
    reflectionAnswer:
      status === "complete" && day % 2 === 0
        ? "Getting the state and validation to agree with each other without extra re-renders."
        : status === "complete"
        ? "Untangling an edge case I hadn't planned for until I hit it."
        : null,
  });
}
write("submissions.json", days);

// ---------- Commit previews (for verified GitHub submissions) ----------
const commits = days
  .filter((d) => d.github.url)
  .map((d, i) => ({
    day: d.day,
    message: commitMessages[i] || `Progress on Day ${d.day} task`,
    linesAdded: 60 + ((d.day * 17) % 140),
    linesRemoved: 4 + ((d.day * 5) % 30),
    filesChanged: 2 + (d.day % 5),
    summary: `Implemented the core requirement for Day ${d.day} and pushed a working, reviewable commit.`,
    url: d.github.url,
    timestamp: d.github.submittedAt,
  }));
const day12Commit = commits.find((c) => c.day === 12);
if (day12Commit) {
  day12Commit.message = "Implemented JWT Authentication";
  day12Commit.linesAdded = 128;
  day12Commit.filesChanged = 3;
  day12Commit.summary = "Auth module: login, signup, logout, and a JWT-based session layer.";
}
write("commits.json", commits);

// ---------- Posts ----------
const posts = days
  .filter((d) => d.linkedin.url)
  .map((d) => ({ day: d.day, url: d.linkedin.url, timestamp: d.linkedin.submittedAt }));
write("posts.json", posts);

// ---------- Reflections ----------
const reflections = days
  .filter((d) => d.reflectionAnswer)
  .map((d) => ({ day: d.day, prompt: "What was the hardest part today?", answer: d.reflectionAnswer }));
write("reflections.json", reflections);

// ---------- Buddy ----------
write("buddy.json", {
  username: "rohan",
  name: "Rohan Mehta",
  avatarInitials: "RM",
  track: "Full Stack Web Development",
  lastActivityDay: 18,
  lastActivityLabel: "Rohan submitted Day 18 too",
  cheered: false,
});

// ---------- Achievements ----------
write("achievements.json", [
  { id: "first-commit", label: "First Commit", description: "Submitted your very first proof of work.", icon: "GitCommitHorizontal", unlockedAtDay: 1, unlocked: true },
  { id: "week-one", label: "Week One Done", description: "Completed your first 7 days.", icon: "CalendarCheck", unlockedAtDay: 7, unlocked: true },
  { id: "comeback", label: "Comeback Kid", description: "Bounced back after a missed day.", icon: "RotateCcw", unlockedAtDay: 9, unlocked: true },
  { id: "double-digits", label: "Double Digits", description: "Reached a 10-day streak.", icon: "Flame", unlockedAtDay: 10, unlocked: true },
  { id: "halfway-quarter", label: "Quarter Way", description: "Completed 15 of 60 days.", icon: "Trophy", unlockedAtDay: 15, unlocked: true },
  { id: "halfway", label: "Halfway Hero", description: "Reach Day 30 of 60.", icon: "Milestone", unlockedAtDay: null, unlocked: false },
  { id: "portfolio-ready", label: "Portfolio Ready", description: "Publish your Portfolio Passport.", icon: "IdCard", unlockedAtDay: null, unlocked: false },
  { id: "finisher", label: "60-Day Finisher", description: "Complete all 60 days.", icon: "Medal", unlockedAtDay: null, unlocked: false },
]);

// ---------- Portfolio (derived summary for /profile) ----------
write("portfolio.json", {
  username: "devrshi",
  projectsBuilt: 17,
  daysCompleted: 17,
  commits: commits.length,
  posts: posts.length,
  xp: student.xp,
  portfolioScore: student.portfolioScore,
});

console.log("Generated data files in", DATA_DIR);
