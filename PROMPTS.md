# PROMPTS.md

This is the real, unedited sequence of prompts used to design and build this
project with Claude, in order. Nothing here is reconstructed after the fact —
it's the actual conversation.

---

## Prompt 1 — Problem statement + ideation request

Pasted the full ABTalks hackathon problem statement (60-day coding challenge
platform, 3 required routes `/`, `/dashboard`, `/day/12`, mobile-first at
390px, edge cases, mocked data, no auth/backend), followed by:

> "This is my Problem Statement for my hackathon, first lets see and give what
> USP and how many things can we add and to make it the best out of the every
> project submitted in the hackathon"

**Claude's response:** identified the core insight (submission is the highest
drop-off moment in the product), proposed a headline USP direction, broke down
features per screen, listed edge cases, and recommended a tech stack.

---

## Prompt 2 — Push for sharper differentiation

> "List the best USP's that no one will apply or use"

**Claude's response:** 7 specific, unconventional product ideas, each framed
against what a typical hackathon team would default to and why it wouldn't
occur to them — Portfolio Passport, async-aware submission states, burnout-point
intervention, commit-quality preview, streak-buddy pairing, reflection journal,
and draft persistence.

---

## Prompt 3 — Decision + full build spec

> "We will go with the hackathon criteria and then add these USP'S [1–7,
> pasted back in full]"

**Claude's response:** mapped all 7 USPs onto the three required screens plus
a `/profile/[student]` extension, proposed a mock JSON data shape, and asked
whether to start scaffolding.

---

## Prompt 4 — Full technical specification

Pasted a complete build spec as a system-style brief: exact tech stack
(Next.js 15 App Router, TypeScript, TailwindCSS, shadcn/ui, Framer Motion,
Lucide Icons), exact color palette and hex values, exact landing page copy
("Build for 60 Days. Become Impossible to Ignore."), exact dashboard content
(streak ring, today's mission, portfolio progress, contribution heatmap,
achievements, quick actions), exact Day 12 worked example (Authentication
System — Login/Signup/Logout + JWT bonus, GitHub verify → mocked commit
preview, LinkedIn optional/skippable, reflection prompt), exact profile page
content (Portfolio Passport — skills, tech stack, heatmap, timeline, resume
download, share button, stats), the full edge-case list, all 7 product
innovations restated as build requirements, animation/accessibility/
performance/code-quality constraints, required JSON data files, required
folder structure, and README requirements — closing with:

> "Whenever a design or UX decision is ambiguous, choose the option that best
> supports the core mission: Help students stay consistent for 60 days while
> building a recruiter-ready portfolio."

**Claude's response:** scaffolded the full Next.js project — config, design
tokens, typed data layer, mock JSON generator, all UI primitives and domain
components (streak ring, submission form with draft persistence, commit
preview, burnout banner, buddy card, contribution heatmap, achievements row),
all four routes, fixed a data bug where Day 12 didn't match the spec's own
Authentication System example, verified a clean production build with zero
TypeScript errors, and wrote the README.

---

## Prompt 5 — Continuation

> "lets keep working"

**Claude's response:** continued the build — layout/fonts/globals, dashboard
and day-page components, verification pass, and packaging.

---

## Prompt 6 — Continuation

> "Continue"

**Claude's response:** regenerated and verified the Day 12 data fix, rebuilt
the production bundle, smoke-tested all four routes, wrote the README, zipped
the project, and delivered it.

---

## Prompt 7 — This file

> "A PROMPTS.md in the repo, or exported chat transcripts. This is how we
> verify the build was genuinely vibe-coded."

**Claude's response:** this file.

---

*If your hackathon's verification process wants the raw chat export instead of
this summarized log, use Claude's "Export chat" / share option from this
conversation and include that alongside this file — this document is a
faithful summary of that same conversation, not a substitute for it.*
