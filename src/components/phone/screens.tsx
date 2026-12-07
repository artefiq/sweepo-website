"use client";

// Sweepo's screens, rebuilt in HTML from the app's SwiftUI views. Every number is made up.
import { AnimatePresence, motion } from "motion/react";
import { getDict, rp, type Lang } from "@/i18n";
import { NavTitle, ScreenSection } from "./Phone";
import { Confetti, CountUp, useLoop } from "./anim";

const spring = { type: "spring", duration: 0.45, bounce: 0.2 } as const;

/** The made-up state every screen shares, so the numbers agree with each other. */
export const sample = {
  cold: 612_000,
  coldPocket: 567_000,
  // Food has Rp85.000 spare and Monthly is Rp40.000 short, so the plan covers Monthly from Food
  // and sends the rest to Cold (as the cold-money demo works it out).
  foodToMonthly: 40_000,
  foodToCold: 45_000,
  fundFood: 1_400_000,
  sweepMonthly: 150_000,
  sweepFood: 20_000,
};

function HeroCard({ lang, countUp }: { lang: Lang; countUp?: boolean }) {
  const t = getDict(lang).phone;
  return (
    <div className="soft-xs mx-[14px] rounded-[22px] p-[16px]">
      <div className="flex items-center justify-between text-[11.5px] font-medium text-ink-soft">
        <span>{t.week}</span>
        <span className="soft-in-xs rounded-[10px] px-[8px] py-[3px] text-[10px] font-semibold text-ink">{t.daysLeft}</span>
      </div>
      <p className="mt-[12px] text-[11.5px] font-medium text-ink-soft">{t.coldMoney}</p>
      <p className="font-display text-[34px] leading-tight font-bold tracking-tight">
        {countUp ? <CountUp value={sample.cold} /> : <span className="tabular-nums">{rp(sample.cold)}</span>}
      </p>
      <p className="mt-[8px] flex items-center gap-[6px] text-[11px] text-ink-soft">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
          <path d="M7 2v8a3 3 0 0 0 3 3v9M7 2v6M10 2v6M17 2c-2 2-2 6 0 8v12" />
        </svg>
        {t.today}
      </p>
      <p className="soft-in-xs mt-[12px] rounded-[14px] p-[11px] text-[11px] leading-snug">{t.tip}</p>
      <div className="mt-[14px] rounded-full bg-accent py-[10px] text-center text-[12.5px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
        {t.update}
      </div>
    </div>
  );
}

function TransferCard({
  lang,
  to,
  from,
  reason,
  amount,
  pressed,
}: {
  lang: Lang;
  to: string;
  from: string;
  reason: string;
  amount: number;
  pressed?: boolean;
}) {
  const t = getDict(lang).phone;
  return (
    <div className="soft-xs flex items-center gap-[10px] rounded-[18px] px-[14px] py-[12px]">
      <div className="min-w-0 flex-1">
        <p className="text-[12.5px] font-semibold">
          {t.to} {to}
        </p>
        <p className="text-[11px] text-ink-soft">
          {t.from} {from}
        </p>
        <p className="mt-[2px] text-[9.5px] leading-tight text-ink-soft">{reason}</p>
        <p className="mt-[8px] text-[15px] font-semibold tabular-nums">{rp(amount)}</p>
      </div>
      <span
        className={`rounded-full px-[13px] py-[7px] text-[11.5px] font-semibold text-accent transition-all duration-200 ${
          pressed ? "soft-in-xs scale-95" : "soft-xs"
        }`}
      >
        {t.done}
      </span>
    </div>
  );
}

/** Home: the week, cold money counting up, today's money and a tip. Used in the hero. */
export function HomeScreen({ lang }: { lang: Lang }) {
  const t = getDict(lang).phone;
  return (
    <div className="h-full">
      <NavTitle title={t.title} />
      <HeroCard lang={lang} countUp />
      <div className="mt-[22px] px-[14px]">
        <ScreenSection title={t.moveMoney} />
        <TransferCard lang={lang} to={t.pocketMonthly} from={t.pocketFood} reason={t.overspent} amount={sample.foodToMonthly} />
      </div>
    </div>
  );
}

const moveTimes = [1600, 700, 1500, 700, 1500, 2200];

/** Move money: each suggestion is ticked Done in turn, with the Undo banner, until nothing's left. */
export function MovesScreen({ lang }: { lang: Lang }) {
  const t = getDict(lang).phone;
  const { ref, step } = useLoop(6, moveTimes);
  const cards = [
    { key: "a", to: t.pocketMonthly, from: t.pocketFood, reason: t.overspent, amount: sample.foodToMonthly, gone: step >= 2, pressed: step === 1 },
    { key: "b", to: t.pocketCold, from: t.pocketFood, reason: t.leftover, amount: sample.foodToCold, gone: step >= 4, pressed: step === 3 },
  ];
  const banner = step === 2 || step === 3 ? cards[0] : step === 4 ? cards[1] : null;

  return (
    <div ref={ref} className="relative h-full">
      <NavTitle title={t.title} />
      <div className="soft-xs mx-[14px] flex items-baseline justify-between rounded-[18px] px-[14px] py-[12px]">
        <span className="text-[11.5px] font-medium text-ink-soft">{t.coldMoney}</span>
        <span className="font-display text-[20px] font-bold tabular-nums">{rp(sample.cold)}</span>
      </div>
      <div className="mt-[20px] px-[14px]">
        <ScreenSection title={t.moveMoney} />
        <div className="flex flex-col gap-[12px]">
          <AnimatePresence initial={false}>
            {cards
              .filter((c) => !c.gone)
              .map((c) => (
                <motion.div
                  key={c.key}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.25 } }}
                  transition={spring}
                >
                  <TransferCard lang={lang} to={c.to} from={c.from} reason={c.reason} amount={c.amount} pressed={c.pressed} />
                </motion.div>
              ))}
          </AnimatePresence>
          <AnimatePresence>
            {step === 5 && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-start gap-[8px] px-[4px] text-[12px] leading-snug text-ink-soft"
              >
                <span className="text-good">✓</span>
                {t.nothing}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
        <p className="mt-[12px] px-[4px] text-[10px] text-ink-soft">{t.moveFooter}</p>
      </div>

      <AnimatePresence>
        {banner && (
          <motion.div
            key={banner.key}
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={spring}
            className="absolute inset-x-[14px] bottom-[26px] flex items-center justify-between rounded-[16px] bg-ink px-[14px] py-[11px] text-[11px] text-page"
          >
            <span>
              {t.moved} {rp(banner.amount)} → {banner.to}
            </span>
            <span className="font-semibold text-[#5ac8fa]">{t.undo}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const paydayTimes = [1400, 800, 900, 800, 1600, 800, 2600];

/** Payday: slots on top, sweep leftovers to Cold, fund a pocket, then confetti. */
export function PaydayScreen({ lang }: { lang: Lang }) {
  const t = getDict(lang).phone;
  const { ref, step } = useLoop(7, paydayTimes);
  // 0 sweep · 1 row 1 ticked · 2 row 2 ticked · 3 sent (pressed) · 4 fund · 5 sent (pressed) · 6 all done
  const page = step <= 3 ? "sweep" : step <= 5 ? "fund" : "done";
  const slot = (i: number) => {
    const done = (i === 0 && step >= 4) || (i === 1 && step >= 6) || (i === 2 && step >= 6);
    const here = (i === 0 && page === "sweep") || (i === 1 && page === "fund") || (i === 2 && page === "done");
    return done ? "bg-good shadow-[inset_0_0_6px_rgba(255,255,255,0.6)]" : here ? "bg-accent" : "bg-ink/25";
  };
  const rows = [
    { name: t.pocketMonthly, amount: sample.sweepMonthly, ticked: step >= 1 },
    { name: t.pocketFood, amount: sample.sweepFood, ticked: step >= 2 },
  ];

  return (
    <div ref={ref} className="relative flex h-full flex-col px-[16px] pb-[30px]">
      <div className="flex items-center gap-[10px] pt-[6px]">
        <span className="soft-xs grid h-[28px] w-[28px] place-items-center rounded-full text-[12px] text-ink-soft">✕</span>
        <div className="flex flex-1 gap-[5px]">
          {[0, 1, 2].map((i) => (
            <span key={i} className={`h-[7px] flex-1 rounded-full transition-colors duration-300 ${slot(i)}`} />
          ))}
        </div>
      </div>

      <div className="relative mt-[20px] flex-1">
        <AnimatePresence mode="wait" initial={false}>
          {page === "sweep" && (
            <motion.div key="sweep" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
              <p className="text-[28px]">🧹</p>
              <p className="font-display mt-[6px] text-[21px] leading-tight font-bold">{t.sweepTitle}</p>
              <p className="mt-[6px] text-[11.5px] text-ink-soft">{t.sweepSub}</p>
              <div className="soft-xs mt-[18px] rounded-[18px] px-[14px] py-[4px]">
                {rows.map((r, i) => (
                  <div key={r.name} className={`flex items-center gap-[10px] py-[11px] ${i ? "border-t border-line" : ""}`}>
                    <motion.span
                      animate={{ scale: r.ticked ? [1, 1.25, 1] : 1 }}
                      className={`grid h-[18px] w-[18px] place-items-center rounded-full text-[10px] text-white ${r.ticked ? "bg-good" : "border-[1.5px] border-ink-faint"}`}
                    >
                      {r.ticked ? "✓" : ""}
                    </motion.span>
                    <span className={`flex-1 text-[12px] ${r.ticked ? "text-ink-soft" : ""}`}>
                      {r.name} → {t.pocketCold}
                    </span>
                    <span className="text-[12px] text-ink-soft tabular-nums">{rp(r.amount)}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
          {page === "fund" && (
            <motion.div key="fund" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
              <p className="text-[28px]">🍜</p>
              <p className="font-display mt-[6px] text-[21px] leading-tight font-bold">{t.fundTitle}</p>
              <p className="mt-[6px] text-[11.5px] text-ink-soft">{t.fundSub}</p>
              <p className="font-display soft-in-xs mt-[22px] rounded-[16px] py-[16px] text-center text-[28px] font-bold tabular-nums">{rp(sample.fundFood)}</p>
            </motion.div>
          )}
          {page === "done" && (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={spring} className="pt-[40px] text-center">
              <p className="text-[54px]">🎉</p>
              <p className="font-display mt-[8px] text-[24px] font-bold">{t.allDone}</p>
              <p className="mx-auto mt-[6px] max-w-[200px] text-[11.5px] text-ink-soft">{t.allDoneSub}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {page !== "done" && (
        <div className="flex flex-col gap-[8px]">
          <div
            className={`rounded-full bg-accent py-[13px] text-center text-[13px] font-semibold text-white transition-transform duration-200 ${
              step === 3 || step === 5 ? "scale-95 shadow-[inset_2px_3px_6px_rgba(0,0,0,0.3)]" : step === 2 || step === 4 ? "glow-pulse" : ""
            }`}
          >
            {t.sent}
          </div>
          <p className="py-[6px] text-center text-[12px] font-semibold text-ink-soft">{t.notYet}</p>
        </div>
      )}
      {page === "done" && <Confetti />}
    </div>
  );
}

/** The medium Home Screen widget and the rectangular Lock Screen one. */
export function Widgets({ lang }: { lang: Lang }) {
  const t = getDict(lang).phone;
  const f = getDict(lang).home.features;
  const pockets = [
    [t.pocketMonthly, 1_310_000],
    [t.pocketFood, 1_135_000],
    [t.pocketCold, sample.coldPocket],
  ] as const;
  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-end sm:justify-center">
      <div role="img" aria-label={`${f.widgetMedium}: ${t.coldMoney} ${rp(sample.cold)}`} className="soft flex w-[300px] gap-4 rounded-[26px] p-[18px]">
        <div className="flex flex-col">
          <span className="text-[11px] font-medium text-ink-soft">{t.coldMoney}</span>
          <span className="font-display text-[26px] leading-tight font-bold tabular-nums">{rp(sample.cold)}</span>
          <span className="mt-auto text-[10.5px] font-semibold text-ink-soft">{t.daysLeft}</span>
        </div>
        <div className="ml-auto flex flex-col justify-center gap-[6px] text-[10.5px]">
          {pockets.map(([name, amount]) => (
            <div key={name} className="flex justify-between gap-3">
              <span className="text-ink-soft">{name}</span>
              <span className="font-medium tabular-nums">{rp(amount)}</span>
            </div>
          ))}
        </div>
      </div>
      <div role="img" aria-label={`${f.widgetLock}: ${t.coldMoney} ${rp(sample.cold)}`} className="ice-gradient relative w-[200px] overflow-hidden rounded-[26px] px-4 pt-3 pb-4 text-white shadow-[9px_9px_22px_var(--shade),-6px_-6px_16px_var(--hl)]">
        <p className="font-display text-center text-[46px] leading-none font-bold opacity-95">9:41</p>
        <div className="mt-3 rounded-[14px] bg-white/20 px-3 py-2 backdrop-blur">
          <p className="text-[9.5px] opacity-85">
            {t.coldMoney} · {t.widgetLeft}
          </p>
          <p className="font-display text-[17px] leading-tight font-bold tabular-nums">{rp(sample.cold)}</p>
          <p className="text-[9.5px] opacity-85">
            {t.widgetToday} {rp(50_000)}
          </p>
        </div>
      </div>
    </div>
  );
}
