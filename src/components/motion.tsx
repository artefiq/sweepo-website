"use client";

import { motion, type HTMLMotionProps } from "motion/react";

// Timings borrowed from the promo video: a slow premium ease for moves, springs for pops.
export const easeMove = [0.65, 0, 0.35, 1] as const;
export const easeOut = [0.22, 1, 0.36, 1] as const;
export const pop = { type: "spring", damping: 12, stiffness: 160, mass: 0.8 } as const;

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({
  delay = 0,
  y = 28,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: easeOut, delay }}
      {...props}
    />
  );
}
