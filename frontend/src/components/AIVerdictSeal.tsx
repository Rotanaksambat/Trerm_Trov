'use client';

import { motion } from 'framer-motion';

/**
 * The one deliberately bold element on the page: a circular gilt seal,
 * styled after the certification/royal stamps used on traditional Khmer
 * documents, that "stamps" onto the winning product when the AI verdict
 * lands. Everything else in the UI stays quiet so this reads as the
 * moment of decision rather than one more badge among many.
 */
export function AIVerdictSeal({ label, score }: { label: string; score: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.4, rotate: -8 }}
      animate={{ opacity: 1, scale: 1, rotate: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className="relative flex h-24 w-24 shrink-0 items-center justify-center"
      role="img"
      aria-label={`${label}: ${score} out of 100`}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full drop-shadow-seal">
        <circle cx="50" cy="50" r="46" fill="none" stroke="var(--color-gold)" strokeWidth="2" />
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
        {/* Radiating notches, evoking a wax/certification seal edge */}
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i / 16) * 2 * Math.PI;
          const x1 = 50 + Math.cos(angle) * 46;
          const y1 = 50 + Math.sin(angle) * 46;
          const x2 = 50 + Math.cos(angle) * 40;
          const y2 = 50 + Math.sin(angle) * 40;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="var(--color-gold)"
              strokeWidth="1"
            />
          );
        })}
      </svg>
      <div className="relative flex flex-col items-center justify-center text-center">
        <span className="font-display text-2xl leading-none text-gold">{score}</span>
        <span className="mt-1 text-[9px] uppercase tracking-wider text-gold-soft">{label}</span>
      </div>
    </motion.div>
  );
}
