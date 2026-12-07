"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { rp } from "@/i18n";

/**
 * Steps through 0…count-1 on a timer while `ref` is on screen, then starts over.
 * With Reduce Motion it stays on `still`, so the screen is a plain picture.
 */
export function useLoop(count: number, durations: number[], still = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % count), durations[step] ?? 1200);
    return () => clearTimeout(t);
  }, [inView, reduce, step, count, durations]);

  return { ref, step: reduce ? still : step };
}

/** A rupiah amount that counts up from zero the first time it scrolls into view, like the app's numeric text. */
export function CountUp({ value, className = "" }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(Math.round(v / 1000) * 1000),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {rp(shown)}
    </span>
  );
}

const confettiColors = ["#6FD0FF", "#0A84FF", "#FFD60A", "#FF6B6B", "#30D158", "#BF5AF2"];

/** A burst of falling confetti, as at the end of payday. Positions are fixed per piece, so it renders the same every time. */
export function Confetti({ pieces = 28 }: { pieces?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: pieces }, (_, i) => {
        const x = (i * 37) % 100;
        const delay = ((i * 13) % 10) / 25;
        const drift = ((i * 29) % 40) - 20;
        const spin = ((i * 53) % 360) + 180;
        return (
          <span
            key={i}
            className="confetti absolute top-[-12px] block h-[10px] w-[6px] rounded-[2px]"
            style={
              {
                left: `${x}%`,
                background: confettiColors[i % confettiColors.length],
                animationDelay: `${delay}s`,
                "--drift": `${drift}px`,
                "--spin": `${spin}deg`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </div>
  );
}
