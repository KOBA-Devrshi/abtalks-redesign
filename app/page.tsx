import Link from "next/link";
import { ArrowRight, Flame, Briefcase, Rocket, GitCommitHorizontal, Linkedin, BadgeCheck } from "lucide-react";
import { PhoneMockup } from "@/components/PhoneMockup";
import { Timeline } from "@/components/Timeline";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const whyCards = [
  {
    icon: Flame,
    emoji: "🔥",
    title: "Build Consistency",
    body: "One task, every day, for 60 days. No 12-hour weekend crunch — just steady, compounding progress.",
  },
  {
    icon: Briefcase,
    emoji: "💼",
    title: "Recruiter Visibility",
    body: "Every commit and post is public. Recruiters see 60 days of real work before they ever read your resume.",
  },
  {
    icon: Rocket,
    emoji: "🚀",
    title: "Build a Portfolio",
    body: "Your daily proof compiles automatically into a Portfolio Passport — one link that tells your whole story.",
  },
];

const socialProof = [
  { name: "Ananya Sharma", track: "Full Stack", day: 60, commits: 61, posts: 58, badge: "Internship @ Razorpay" },
  { name: "Karthik Iyer", track: "AI / ML", day: 60, commits: 63, posts: 60, badge: "Internship @ Zomato" },
  { name: "Priya Nair", track: "DSA", day: 45, commits: 47, posts: 42, badge: "3 Interview Calls" },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border-subtle bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <span className="text-[15px] font-bold tracking-tight text-white">
            AB<span className="text-primary">Talks</span>
          </span>
          <Link href="/dashboard">
            <Button size="sm">Start Your Journey</Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:pb-24 sm:pt-20">
        <div className="grid items-center gap-12 sm:grid-cols-2">
          <div>
            <Badge tone="primary" className="mb-5">
              🇮🇳 Built for Indian college students
            </Badge>
            <h1 className="text-balance text-[2.3rem] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
              Build for 60 Days.
              <br />
              Become <span className="text-primary">Impossible to Ignore.</span>
            </h1>
            <p className="mt-5 max-w-md text-balance text-[15px] leading-relaxed text-text-secondary">
              One GitHub commit. One LinkedIn post. Every day.
              <br />
              Build consistency. Build your portfolio. Build your career.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/dashboard">
                <Button size="lg">
                  Start Your Journey <ArrowRight size={16} />
                </Button>
              </Link>
              <Link href="/day/12">
                <Button size="lg" variant="outline">
                  See Demo
                </Button>
              </Link>
            </div>
            <p className="mt-6 text-xs text-text-muted">
              No signup needed to explore · Mocked data throughout this preview
            </p>
          </div>
          <PhoneMockup />
        </div>
      </section>

      {/* Why ABTalks */}
      <section className="border-t border-border-subtle bg-white/[0.015] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">Why ABTalks</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {whyCards.map((c) => (
              <Card key={c.title} className="p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-xl">
                  {c.emoji}
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">{c.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">
            60 Days, Mapped Out
          </h2>
          <p className="mt-2 text-center text-sm text-text-secondary">
            Every milestone marks something real — not just a badge.
          </p>
          <div className="mt-12">
            <Timeline />
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="border-t border-border-subtle bg-white/[0.015] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">
            Students Who Finished
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {socialProof.map((s) => (
              <Card key={s.name} className="p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
                    {s.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{s.name}</p>
                    <p className="text-xs text-text-muted">{s.track}</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-base font-bold text-white">{s.day}</p>
                    <p className="text-[10px] text-text-muted">Days</p>
                  </div>
                  <div>
                    <p className="flex items-center justify-center gap-1 text-base font-bold text-white">
                      <GitCommitHorizontal size={12} className="text-text-muted" /> {s.commits}
                    </p>
                    <p className="text-[10px] text-text-muted">Commits</p>
                  </div>
                  <div>
                    <p className="flex items-center justify-center gap-1 text-base font-bold text-white">
                      <Linkedin size={12} className="text-text-muted" /> {s.posts}
                    </p>
                    <p className="text-[10px] text-text-muted">Posts</p>
                  </div>
                </div>
                <Badge tone="success" className="mt-4 w-full justify-center">
                  <BadgeCheck size={12} /> {s.badge}
                </Badge>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-2xl px-5 text-center">
          <h2 className="text-balance text-3xl font-bold text-white sm:text-4xl">
            Start Your 60-Day Journey
          </h2>
          <p className="mt-4 text-balance text-sm text-text-secondary sm:text-base">
            Your future recruiter is scrolling GitHub and LinkedIn right now.
            Give them something to find.
          </p>
          <Link href="/dashboard" className="mt-8 inline-block">
            <Button size="lg">
              Start Your Journey <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-border-subtle py-8 text-center text-xs text-text-muted">
        Built for the ABTalks Redesign Hackathon · All data on this site is mocked.
      </footer>
    </main>
  );
}
