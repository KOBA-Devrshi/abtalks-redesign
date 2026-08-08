"use client";

import { motion } from "framer-motion";
import { HeartHandshake } from "lucide-react";

export function BurnoutBanner({ day }: { day: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-start gap-3 rounded-2xl border border-warning/20 bg-warning/[0.06] p-4"
    >
      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-warning/15 text-warning">
        <HeartHandshake size={18} />
      </div>
      <div>
        <p className="text-sm font-semibold text-white">
          Day {day} is where most students quit.
        </p>
        <p className="mt-0.5 text-sm text-text-secondary">
          You don&apos;t have to build something impressive today. Just 20 focused
          minutes keeps the streak — and the momentum — alive.
        </p>
      </div>
    </motion.div>
  );
}
