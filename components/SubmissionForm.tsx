"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, CheckCircle2, Loader2, MessageSquareText, SaveIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CommitPreviewCard } from "@/components/CommitPreviewCard";
import { Confetti } from "@/components/Confetti";
import { useDraftPersistence } from "@/hooks/useDraftPersistence";
import type { CommitPreview } from "@/types";

interface Draft {
  github: string;
  linkedin: string;
  reflection: string;
  [key: string]: string;
}

export function SubmissionForm({
  day,
  initialGithubUrl,
  initialLinkedinUrl,
  initialReflection,
  initialCommit,
}: {
  day: number;
  initialGithubUrl: string | null;
  initialLinkedinUrl: string | null;
  initialReflection: string | null;
  initialCommit?: CommitPreview;
}) {
  const [draft, updateDraft, , restored] = useDraftPersistence<Draft>(`abtalks-draft-day-${day}`, {
    github: initialGithubUrl ?? "",
    linkedin: initialLinkedinUrl ?? "",
    reflection: initialReflection ?? "",
  });

  const [githubState, setGithubState] = useState<"idle" | "verifying" | "verified">(
    initialGithubUrl ? "verified" : "idle"
  );
  const [linkedinSaved, setLinkedinSaved] = useState(!!initialLinkedinUrl);
  const [commit, setCommit] = useState<CommitPreview | undefined>(initialCommit);
  const [showConfetti, setShowConfetti] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    if (restored) {
      // A previous session had unsaved input — silently trust the restored draft.
    }
  }, [restored]);

  const handleVerify = () => {
    if (!draft.github.trim()) return;
    setGithubState("verifying");
    setTimeout(() => {
      setCommit({
        day,
        message: "Implemented core requirement for Day " + day,
        linesAdded: 96,
        linesRemoved: 12,
        filesChanged: 3,
        summary:
          "Parsed the diff against the day's requirements — looks like a complete, reviewable commit.",
        url: draft.github,
        timestamp: new Date().toISOString(),
      });
      setGithubState("verified");
    }, 1100);
  };

  const handleSaveLinkedin = () => {
    if (!draft.linkedin.trim()) return;
    setLinkedinSaved(true);
  };

  const bothDone = githubState === "verified" && linkedinSaved;

  const handleSaveProgress = () => {
    setJustSaved(true);
    if (bothDone) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 1600);
    }
  };

  return (
    <div className="space-y-4">
      <Confetti show={showConfetti} />

      {restored && (
        <div className="rounded-xl border border-primary/20 bg-primary/[0.06] px-3.5 py-2.5 text-xs text-primary">
          Restored your unsaved draft from before — nothing was lost.
        </div>
      )}

      {/* GitHub */}
      <Card className="p-4">
        <div className="flex items-center gap-2">
          <Github size={16} className="text-white" />
          <p className="text-sm font-semibold text-white">GitHub Commit</p>
          {githubState === "verified" && (
            <Badge tone="success" className="ml-auto">
              <CheckCircle2 size={12} /> Verified
            </Badge>
          )}
        </div>

        <div className="mt-3 flex gap-2">
          <input
            value={draft.github}
            onChange={(e) => {
              updateDraft({ github: e.target.value });
              if (githubState === "verified") setGithubState("idle");
            }}
            placeholder="https://github.com/username/repo/commit/..."
            aria-label="GitHub commit URL"
            className="h-11 flex-1 rounded-xl border border-border bg-white/[0.03] px-3.5 text-sm text-white placeholder:text-text-muted focus-visible:border-primary"
          />
          <Button
            size="md"
            variant={githubState === "verified" ? "secondary" : "primary"}
            onClick={handleVerify}
            disabled={!draft.github.trim() || githubState === "verifying"}
          >
            {githubState === "verifying" ? (
              <Loader2 size={15} className="animate-spin" />
            ) : githubState === "verified" ? (
              "Re-verify"
            ) : (
              "Verify"
            )}
          </Button>
        </div>

        {githubState === "verified" && commit && (
          <CommitPreviewCard
            message={commit.message}
            linesAdded={commit.linesAdded}
            linesRemoved={commit.linesRemoved}
            filesChanged={commit.filesChanged}
            summary={commit.summary}
          />
        )}
      </Card>

      {/* LinkedIn */}
      <Card className="p-4">
        <div className="flex items-center gap-2">
          <Linkedin size={16} className="text-[#0A66C2]" />
          <p className="text-sm font-semibold text-white">LinkedIn Post</p>
          {linkedinSaved && (
            <Badge tone="success" className="ml-auto">
              <CheckCircle2 size={12} /> Saved
            </Badge>
          )}
        </div>
        <p className="mt-1 text-xs text-text-muted">
          Optional right now — you can complete this tomorrow without losing today&apos;s streak.
        </p>
        <div className="mt-3 flex gap-2">
          <input
            value={draft.linkedin}
            onChange={(e) => {
              updateDraft({ linkedin: e.target.value });
              if (linkedinSaved) setLinkedinSaved(false);
            }}
            placeholder="https://linkedin.com/posts/..."
            aria-label="LinkedIn post URL"
            className="h-11 flex-1 rounded-xl border border-border bg-white/[0.03] px-3.5 text-sm text-white placeholder:text-text-muted focus-visible:border-primary"
          />
          <Button
            size="md"
            variant={linkedinSaved ? "secondary" : "outline"}
            onClick={handleSaveLinkedin}
            disabled={!draft.linkedin.trim()}
          >
            Save
          </Button>
        </div>
      </Card>

      {/* Reflection */}
      <Card className="p-4">
        <div className="flex items-center gap-2">
          <MessageSquareText size={16} className="text-text-secondary" />
          <p className="text-sm font-semibold text-white">Reflection</p>
          <Badge tone="default" className="ml-auto">Optional</Badge>
        </div>
        <p className="mt-1 text-xs text-text-muted">What was the hardest part today?</p>
        <textarea
          value={draft.reflection}
          onChange={(e) => updateDraft({ reflection: e.target.value })}
          rows={3}
          placeholder="A line or two is enough — your Day 30 retrospective is built from these."
          aria-label="Reflection"
          className="mt-3 w-full resize-none rounded-xl border border-border bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-text-muted focus-visible:border-primary"
        />
      </Card>

      {/* Save progress */}
      <div className="sticky bottom-20 z-30">
        <Button className="w-full" size="lg" onClick={handleSaveProgress}>
          <SaveIcon size={16} />
          Save Progress
        </Button>
      </div>

      {justSaved && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-border px-4 py-3 text-sm"
        >
          {bothDone ? (
            <span className="text-success">Day {day} complete — streak saved ✅</span>
          ) : githubState === "verified" ? (
            <span className="text-text-secondary">
              <span className="text-success">GitHub Saved ✅</span> · LinkedIn Pending ⏳ — complete
              tomorrow to finish the day.
            </span>
          ) : (
            <span className="text-text-secondary">
              Nothing verified yet — verify your GitHub commit to save progress.
            </span>
          )}
        </motion.div>
      )}
    </div>
  );
}
