"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { getDict, rp, type Lang } from "@/i18n";
import { pop } from "../motion";

/** The hero phone with a few soft chips drifting around it at different scroll speeds. */
export function HeroFloat({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = getDict(lang).phone;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const slow = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const fast = useTransform(scrollYProgress, [0, 1], [70, -70]);

  const chips = [
    { y: fast, className: "top-[27%] right-[calc(100%-22px)]", body: <>🧊 <b className="tabular-nums">{rp(612_000)}</b> {t.pocketCold.toLowerCase()}</>, delay: 0.5 },
    { y: slow, className: "top-[50%] left-[calc(100%-22px)]", body: <><span className="text-good">✓</span> {t.done}</>, delay: 0.7 },
    { y: fast, className: "bottom-[8%] right-[calc(100%-22px)]", body: <>💸 {t.paydayTitle}</>, delay: 0.9 },
  ];

  return (
    <div ref={ref} className="relative">
      <motion.div aria-hidden style={{ y: slow }} className="ice-gradient absolute top-1/2 left-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl" />
      {children}
      {chips.map((c, i) => (
        <motion.div
          key={i}
          aria-hidden
          style={{ y: c.y }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...pop, delay: c.delay }}
          className={`font-display soft-sm absolute z-10 hidden rounded-full sm:block px-4 py-2.5 text-sm font-semibold whitespace-nowrap ${c.className}`}
        >
          {c.body}
        </motion.div>
      ))}
    </div>
  );
}
