"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { getDict, rp, type Lang } from "@/i18n";

// A simplified BudgetEngine (see the app's docs/HOW-IT-WORKS.md): made-up bills and allowances.
const MONTHLY_NEEDS = 1_000_000; // unpaid bills
const FOOD_WEEKLY = 350_000;
const FOOD_WEEKS_LEFT = 3; // the current week counts in full
const FOOD_NEEDS = FOOD_WEEKLY * FOOD_WEEKS_LEFT;
const FOOD_PACE = Math.round((FOOD_WEEKLY * 3) / 7); // 3 days into the week: normal spending so far

const start = { monthly: 960_000, food: 1_135_000, cold: 567_000 };

type Tone = "good" | "warn" | "bad";
type Move = { from: string; to: string; amount: number; reason: string };

function work(b: typeof start, names: { monthly: string; food: string; cold: string }, reasons: { leftover: string; overspent: string }) {
  const pockets = [
    { key: "monthly", name: names.monthly, balance: b.monthly, needs: MONTHLY_NEEDS, pace: 0 },
    { key: "food", name: names.food, balance: b.food, needs: FOOD_NEEDS, pace: FOOD_PACE },
  ].map((p) => {
    const diff = p.balance - p.needs;
    const tone: Tone = diff >= 0 ? "good" : -diff <= p.pace ? "warn" : "bad";
    const deficit = tone === "bad" ? -diff - p.pace : 0;
    return { ...p, diff, tone, deficit, surplus: Math.max(diff, 0) };
  });

  const cold = b.cold + pockets.reduce((s, p) => s + p.surplus - p.deficit, 0);

  // The transfer plan: cover deficits from the largest surplus, then from Cold; leftovers go to Cold.
  const moves: Move[] = [];
  const surplus = new Map(pockets.map((p) => [p.name, p.surplus]));
  let coldLeft = b.cold;
  let short = 0;
  for (const p of [...pockets].filter((p) => p.deficit > 0).sort((a, z) => z.deficit - a.deficit)) {
    let need = p.deficit;
    const donor = [...surplus.entries()].filter(([n, s]) => n !== p.name && s > 0).sort((a, z) => z[1] - a[1])[0];
    if (donor) {
      const amt = Math.min(need, donor[1]);
      moves.push({ from: donor[0], to: p.name, amount: amt, reason: reasons.overspent });
      surplus.set(donor[0], donor[1] - amt);
      need -= amt;
    }
    if (need > 0 && coldLeft > 0) {
      const amt = Math.min(need, coldLeft);
      moves.push({ from: names.cold, to: p.name, amount: amt, reason: reasons.overspent });
      coldLeft -= amt;
      need -= amt;
    }
    short += need;
  }
  for (const [name, s] of surplus) if (s > 0) moves.push({ from: name, to: names.cold, amount: s, reason: reasons.leftover });

  const tone: Tone = cold < 0 || short > 0 ? "bad" : pockets.some((p) => p.tone === "warn") ? "warn" : "good";
  return { pockets, cold, moves, short, tone };
}

const toneText: Record<Tone, string> = { good: "text-good", warn: "text-warn", bad: "text-bad" };
const toneDot: Record<Tone, string> = { good: "bg-good", warn: "bg-warn", bad: "bg-bad" };

function Slider({ label, value, max, onChange }: { label: string; value: number; max: number; onChange: (v: number) => void }) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="font-display font-bold">
          {label}
        </label>
        <span className="text-sm font-semibold tabular-nums">{rp(value)}</span>
      </div>
      <input
        id={id}
        type="range"
        min={0}
        max={max}
        step={5_000}
        value={value}
        aria-valuetext={rp(value)}
        onChange={(e) => onChange(Number(e.target.value))}
        className="soft-range mt-3"
      />
    </div>
  );
}

export function ColdDemo({ lang }: { lang: Lang }) {
  const t = getDict(lang).home.demo;
  const p = getDict(lang).phone;
  const [b, setB] = useState(start);
  const names = { monthly: p.pocketMonthly, food: p.pocketFood, cold: p.pocketCold };
  const r = work(b, names, { leftover: p.leftover, overspent: p.overspent });
  const status = r.tone === "good" ? t.statusGood : r.tone === "warn" ? t.statusWarn : t.statusBad;
  const changed = b.monthly !== start.monthly || b.food !== start.food || b.cold !== start.cold;

  return (
    <div className="soft rounded-[2rem] p-5 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold">{t.title}</h3>
          <p className="mt-1 max-w-xl text-ink-soft">{t.body}</p>
        </div>
        <button
          type="button"
          onClick={() => setB(start)}
          disabled={!changed}
          className="font-display soft-sm shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-accent transition-opacity disabled:opacity-40"
        >
          {t.reset}
        </button>
      </div>
      <p className="soft-in mt-5 rounded-2xl px-4 py-3 text-sm text-ink-soft">{t.assumptions}</p>

      <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.1fr] [&>*]:min-w-0">
        <div className="flex flex-col gap-6">
          <Slider label={names.monthly} value={b.monthly} max={2_000_000} onChange={(v) => setB({ ...b, monthly: v })} />
          <Slider label={names.food} value={b.food} max={2_000_000} onChange={(v) => setB({ ...b, food: v })} />
          <Slider label={names.cold} value={b.cold} max={1_500_000} onChange={(v) => setB({ ...b, cold: v })} />
        </div>

        <div className="flex flex-col gap-4">
          <div className="soft-in rounded-[1.5rem] p-5" aria-live="polite">
            <p className="text-sm font-medium text-ink-soft">{t.cold}</p>
            <p className={`font-display text-4xl font-bold tabular-nums sm:text-5xl ${r.cold < 0 ? "text-bad" : ""}`}>{rp(r.cold)}</p>
            <p className={`mt-2 flex items-center gap-2 text-sm font-semibold ${toneText[r.tone]}`}>
              <span aria-hidden className={`h-2.5 w-2.5 rounded-full ${toneDot[r.tone]}`} />
              {status}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {r.pockets.map((pk) => (
              <div key={pk.key} className="soft-sm rounded-2xl p-4">
                <p className="font-display font-bold">{pk.name}</p>
                <p className="mt-0.5 text-xs text-ink-soft">
                  {t.needs} {rp(pk.needs)}
                </p>
                <p className={`mt-2 text-sm font-semibold tabular-nums ${toneText[pk.tone]}`}>
                  {rp(pk.diff, true)} <span className="font-normal">{p.untilPayday}</span>
                </p>
                {pk.tone === "warn" && <p className="mt-1 text-xs text-ink-soft">{t.within}</p>}
              </div>
            ))}
          </div>

          <div>
            <p className="font-display px-1 pb-2 text-sm font-bold text-ink-soft">{t.moves}</p>
            <ul className="flex flex-col gap-2">
              <AnimatePresence initial={false} mode="popLayout">
                {r.moves.map((m) => (
                  <motion.li
                    key={`${m.from}-${m.to}`}
                    layout
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="soft-sm flex items-center justify-between gap-3 rounded-2xl px-4 py-3"
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold">
                        {p.to} {m.to} <span className="font-normal text-ink-soft">{p.from} {m.from}</span>
                      </span>
                      <span className="block truncate text-xs text-ink-soft">{m.reason}</span>
                    </span>
                    <span className="shrink-0 font-semibold tabular-nums">{rp(m.amount)}</span>
                  </motion.li>
                ))}
                {r.moves.length === 0 && r.short === 0 && (
                  <motion.li key="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-1 text-sm text-ink-soft">
                    ✓ {t.noMoves}
                  </motion.li>
                )}
                {r.short > 0 && (
                  <motion.li key="short" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-1 text-sm font-semibold text-bad">
                    ⚠︎ {t.shortOverall.replace("{x}", rp(r.short))}
                  </motion.li>
                )}
              </AnimatePresence>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
