"use client";

import { motion } from "framer-motion";
import { GitCommitHorizontal, FilePlus2, Plus, Minus } from "lucide-react";
import { Card } from "@/components/ui/Card";

export function CommitPreviewCard({
  message,
  linesAdded,
  linesRemoved,
  filesChanged,
  summary,
}: {
  message: string;
  linesAdded: number;
  linesRemoved: number;
  filesChanged: number;
  summary: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      transition={{ duration: 0.35 }}
    >
      <Card className="mt-3 border-success/20 bg-success/[0.04] p-3.5">
        <div className="flex items-center gap-2">
          <GitCommitHorizontal size={15} className="text-success" />
          <span className="truncate font-mono text-xs text-white">&ldquo;{message}&rdquo;</span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-text-secondary">{summary}</p>
        <div className="mt-3 flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1 text-success">
            <Plus size={12} /> {linesAdded}
          </span>
          <span className="flex items-center gap-1 text-danger">
            <Minus size={12} /> {linesRemoved}
          </span>
          <span className="flex items-center gap-1 text-text-muted">
            <FilePlus2 size={12} /> {filesChanged} files
          </span>
        </div>
      </Card>
    </motion.div>
  );
}
