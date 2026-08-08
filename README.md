# ABTalks — Redesigned

> Build for 60 Days. Become Impossible to Ignore.

A mobile-first redesign of ABTalks, a 60-day coding challenge platform for Indian
college students. Built for the ABTalks Redesign Hackathon.

**Live demo:** _add your deployed URL here after `vercel deploy` or similar_
**Repo:** _add your GitHub URL here_

## Route Map

```
/
/dashboard
/day/12
```

Plus one product extension, not required but core to the pitch:

```
/profile/devrshi
```

All routes are designed mobile-first at **390px** and expand gracefully to desktop.

## Project Overview

The brief is honest about the product: *"It works. It has never been designed."*
The redesign treats that literally — every screen, animation, and copy decision
exists to remove friction from the one moment that actually determines whether a
student finishes 60 days: **submitting proof of work at 11 PM, tired, on a phone,
with patchy hostel wifi.**

## Product Thinking — Why These Decisions

The brief's own subtext is the real deliverable: a GitHub commit + a LinkedIn post
build recruiter visibility. Almost every team will build an internal streak
tracker. This redesign treats the **Portfolio Passport** (`/profile/devrshi`) as
the actual product — a public, shareable, recruiter-facing page that compiles 60
days of proof automatically. Everything else — the dashboard, the submission
flow — exists to feed that page honestly and painlessly.

## Features

### Required
- **Landing (`/`)** — hero, "Why ABTalks" pillars, a 5-milestone timeline, social
  proof cards, and a single clear CTA.
- **Dashboard (`/dashboard`)** — streak ring, challenge progress, today's mission,
  Portfolio Passport preview, streak-buddy card, GitHub-style contribution
  heatmap, achievements, quick actions.
- **Challenge Day (`/day/12`)** — task brief, requirements, resources accordion,
  and the full submission flow.

### Product Innovations (USPs)
1. **Portfolio Passport** — a public `/profile/[username]` page that auto-compiles
   every commit, post, and reflection into one recruiter-ready page.
2. **Async-aware partial submissions** — GitHub and LinkedIn can be submitted
   independently. A day shows `GitHub ✅ · LinkedIn ⏳ Pending` instead of forcing
   both before saving anything.
3. **Burnout-point intervention** — Days 8–12 (the well-documented drop-off
   window) get a dedicated banner that lowers the bar instead of raising the
   guilt: *"Just 20 focused minutes today."*
4. **Commit-quality preview** — after "verifying" a GitHub URL, a mocked diff
   summary (files changed, lines added/removed, a one-line summary) makes the
   proof feel earned, not just pasted.
5. **Streak-buddy, not a leaderboard** — one quiet accountability partner
   ("Rohan submitted Day 12 too 🎉") instead of competitive ranking, which the
   research on solo, late-night, anxious learners suggests backfires.
6. **Reflection journal** — one optional line per day ("What was the hardest
   part today?"), designed to become a Day 30 retrospective artifact.
7. **Draft persistence** — every field auto-saves to `localStorage` as you type.
   Refresh mid-submission (dead battery, dropped wifi, a roommate walking in)
   and nothing is lost.

### Edge Cases Handled
- **First day, no streak** — unlit flame, "Start Today" copy instead of "0-day streak"
- **A missed day** — non-punitive framing; progress isn't erased, just paused
- **Empty profile** — any unrecognized `/profile/[username]` renders a graceful
  "hasn't started yet" state instead of a 404 or blank page
- **Partial submission** — GitHub done, LinkedIn pending, shown explicitly rather
  than hidden
- **Out-of-range day / unknown route** — a branded not-found state
- Use the **edge-case switcher** at the top of `/dashboard` (Live / Day 1 /
  Missed Day / Empty Profile) to preview these states live without touching code.

## Design Decisions

- **Palette & theme**: near-black background (`#09090B`), elevated card surface
  (`#18181B`), indigo primary (`#4F46E5`) — matched to the brief's own spec, in
  the spirit of Linear/Notion/GitHub: minimal, premium, high-contrast, restrained.
- **Typography**: Inter, with a system-font fallback stack so the build never
  depends on a network fetch at build time.
- **Motion**: Framer Motion used deliberately — page-load reveals, an animated
  streak ring, a subtle confetti burst on day completion, micro-interactions on
  buttons. Nothing is animated just to be animated, and `prefers-reduced-motion`
  is respected globally.
- **Mobile-first**: every layout starts at 390px and is built up, not down from
  desktop. Bottom tab navigation on authenticated pages keeps core actions in
  one-handed thumb reach — the brief's own stated late-night, on-the-phone context.

## Tech Stack

- Next.js 15 (App Router) + TypeScript (strict mode)
- TailwindCSS (custom design tokens, no default theme)
- Framer Motion for animation
- Lucide React for icons
- Mocked JSON data — no backend, no auth, no database

## Folder Structure

```
app/                  Routes (/, /dashboard, /day/[day], /profile/[username])
components/           Reusable UI (submission form, cards, heatmap, nav, etc.)
components/ui/        Design-system primitives (Button, Card, Badge, ProgressBar…)
hooks/                useDraftPersistence (localStorage-backed form state)
lib/                  Typed data-access layer + utilities
types/                Shared TypeScript interfaces
data/                 Mocked JSON: students, tasks, submissions, commits, posts,
                       reflections, buddy, achievements, portfolio
scripts/               Data generator used to produce the JSON above
```

## Setup

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`. No environment variables, auth, or database setup
required — everything runs on the JSON in `/data`.

To produce a production build:

```bash
npm run build
npm run start
```

## Future Improvements

- Real GitHub/LinkedIn API verification in place of the mocked commit preview
- Persisted, shareable Portfolio Passport (currently derived from static mock data)
- Push notifications timed to the 10 PM–2 AM usage window
- A real Day 30 retrospective generator built from stored reflections
- Resume auto-generation from portfolio data
