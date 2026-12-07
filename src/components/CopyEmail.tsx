"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function CopyEmail({ email, labels }: { email: string; labels: { copy: string; copied: string; copiedSr: string } }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked: the address is on screen to select by hand.
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="font-display soft-sm relative inline-flex min-w-[9.5rem] items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold text-accent transition-shadow active:shadow-[inset_3px_3px_6px_var(--shade),inset_-2px_-2px_5px_var(--hl)]"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "y" : "n"}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -8, opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {copied ? labels.copied : labels.copy}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">{copied ? labels.copiedSr : ""}</span>
    </button>
  );
}
