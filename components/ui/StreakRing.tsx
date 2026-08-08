"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";

export function StreakRing({
  streak,
  max = 60,
  size = 136,
}: {
  streak: number;
  max?: number;
  size?: number;
}) {
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(1, streak / max);
  const isLit = streak > 0;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={stroke}
          fill="none"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#streakGradient)"
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference * (1 - pct) }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="streakGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#EF4444" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <Flame
          className={isLit ? "text-warning" : "text-text-muted"}
          size={22}
          fill={isLit ? "#F59E0B" : "transparent"}
        />
        <span className="mt-1 text-3xl font-bold tabular-nums">{streak}</span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-text-muted">
          {isLit ? "Day Streak" : "Start Today"}
        </span>
      </div>
    </div>
  );
}
