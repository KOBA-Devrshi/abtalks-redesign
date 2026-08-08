"use client";

import { motion, AnimatePresence } from "framer-motion";

const COLORS = ["#4F46E5", "#22C55E", "#F59E0B", "#818CF8"];

export function Confetti({ show }: { show: boolean }) {
  const pieces = Array.from({ length: 18 }, (_, i) => i);
  return (
    <AnimatePresence>
      {show && (
        <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
          {pieces.map((i) => {
            const x = (Math.random() - 0.5) * 260;
            const delay = Math.random() * 0.15;
            const color = COLORS[i % COLORS.length];
            return (
              <motion.span
                key={i}
                initial={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                  scale: 0.6,
                  rotate: 0,
                }}
                animate={{
                  opacity: 0,
                  x,
                  y: 420 + Math.random() * 120,
                  rotate: Math.random() * 360,
                  scale: 1,
                }}
                transition={{ duration: 1.4, delay, ease: "easeOut" }}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "20%",
                  width: 7,
                  height: 7,
                  borderRadius: 2,
                  backgroundColor: color,
                }}
              />
            );
          })}
        </div>
      )}
    </AnimatePresence>
  );
}
