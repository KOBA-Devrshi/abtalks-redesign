"use client";

import { motion } from "framer-motion";
import { Flame, GitCommitHorizontal, Linkedin } from "lucide-react";

export function PhoneMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: -2 }}
      animate={{ opacity: 1, y: 0, rotate: -2 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-[240px] select-none sm:w-[260px]"
    >
      <div className="rounded-[2.25rem] border-[6px] border-[#27272A] bg-[#0C0C0F] p-2.5 shadow-elevated">
        <div className="overflow-hidden rounded-[1.6rem] bg-background">
          <div className="flex items-center justify-between px-4 pt-3 text-[10px] text-text-muted">
            <span>9:47</span>
            <span>ABTalks</span>
          </div>

          <div className="mt-3 px-4">
            <p className="text-[11px] text-text-secondary">Good Evening, Devrshi 👋</p>
          </div>

          <div className="mt-3 flex justify-center">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-4 border-primary/30">
              <div className="absolute inset-0 rounded-full border-4 border-t-warning border-r-warning border-b-transparent border-l-transparent" />
              <div className="flex flex-col items-center">
                <Flame size={14} className="text-warning" fill="#F59E0B" />
                <span className="text-lg font-bold">18</span>
              </div>
            </div>
          </div>

          <div className="mx-4 mt-4 rounded-xl border border-border bg-card p-2.5">
            <p className="text-[9px] font-medium uppercase tracking-wide text-text-muted">
              Today&apos;s Mission
            </p>
            <p className="mt-1 text-[11px] font-semibold text-white">Authentication System</p>
            <div className="mt-2 flex gap-1.5">
              <span className="flex items-center gap-1 rounded-full bg-white/5 px-1.5 py-0.5 text-[8px] text-text-secondary">
                <GitCommitHorizontal size={9} /> commit
              </span>
              <span className="flex items-center gap-1 rounded-full bg-white/5 px-1.5 py-0.5 text-[8px] text-text-secondary">
                <Linkedin size={9} /> post
              </span>
            </div>
          </div>

          <div className="mx-4 mt-3 mb-4">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "30%" }}
                transition={{ duration: 1.4, delay: 0.4 }}
                className="h-full rounded-full bg-primary"
              />
            </div>
            <p className="mt-1 text-[9px] text-text-muted">Day 18 / 60 · 30%</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
