"use client";

import { motion } from "framer-motion";
import { Sparkles, Flame, Trophy, Rocket, Medal } from "lucide-react";

const milestones = [
  { day: 1, label: "First Commit", icon: Sparkles, note: "Your streak begins." },
  { day: 15, label: "Quarter Way", icon: Flame, note: "Consistency becomes a habit." },
  { day: 30, label: "Halfway Hero", icon: Trophy, note: "Portfolio starts taking shape." },
  { day: 45, label: "Momentum", icon: Rocket, note: "Recruiters start noticing." },
  { day: 60, label: "Finisher", icon: Medal, note: "A public, 60-day proof of work." },
];

export function Timeline() {
  return (
    <div className="relative">
      <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border sm:left-1/2" />
      <div className="space-y-8">
        {milestones.map((m, i) => (
          <motion.div
            key={m.day}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="relative flex items-start gap-4 sm:justify-center"
          >
            <div className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-card text-primary sm:absolute sm:left-1/2 sm:-translate-x-1/2">
              <m.icon size={17} />
            </div>
            <div className="pt-1.5 sm:w-[calc(50%-2.5rem)] sm:pt-0 sm:odd:mr-auto sm:odd:text-right sm:even:ml-auto">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                Day {m.day}
              </p>
              <p className="text-sm font-semibold text-white">{m.label}</p>
              <p className="text-xs text-text-secondary">{m.note}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
