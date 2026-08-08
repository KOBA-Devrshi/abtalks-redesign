"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { Buddy } from "@/types";

export function BuddyCard({ buddy }: { buddy: Buddy }) {
  const [cheered, setCheered] = useState(buddy.cheered);
  const [burst, setBurst] = useState(false);

  const handleCheer = () => {
    setCheered(true);
    setBurst(true);
    setTimeout(() => setBurst(false), 700);
  };

  return (
    <Card className="relative overflow-hidden p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
          {buddy.avatarInitials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-white">
            Your streak buddy · {buddy.name}
          </p>
          <p className="truncate text-sm text-text-secondary">
            {buddy.lastActivityLabel} 🎉
          </p>
        </div>
        <Button
          size="sm"
          variant={cheered ? "secondary" : "primary"}
          onClick={handleCheer}
          disabled={cheered}
          aria-label="Cheer your buddy"
        >
          {cheered ? "Cheered 👏" : "Send 👏"}
        </Button>
      </div>
      <AnimatePresence>
        {burst && (
          <motion.span
            initial={{ opacity: 1, scale: 0.6, y: 0 }}
            animate={{ opacity: 0, scale: 1.6, y: -24 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="pointer-events-none absolute right-8 top-2 text-xl"
          >
            👏
          </motion.span>
        )}
      </AnimatePresence>
    </Card>
  );
}
