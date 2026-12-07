import Image from "next/image";
import Link from "next/link";
import { getDict, localePath, type Lang } from "@/i18n";
import { CtaWithQr } from "../CtaButton";
import { Reveal } from "../motion";
import { Phone } from "../phone/Phone";
import { HomeScreen, MovesScreen, PaydayScreen, Widgets } from "../phone/screens";
import { ColdDemo } from "./ColdDemo";
import { HeroFloat } from "./HeroFloat";

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="font-display text-sm font-bold tracking-widest text-accent uppercase">{children}</p>;
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 flex flex-col gap-3">
      {items.map((b) => (
        <li key={b} className="flex items-start gap-3">
          <span aria-hidden className="soft-xs mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs text-good">
            ✓
          </span>
          <span className="text-ink-soft">{b}</span>
        </li>
      ))}
    </ul>
  );
}

export function Hero({ lang }: { lang: Lang }) {
  const t = getDict(lang).home.hero;
  return (
    <section className="page-glow overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-12 pb-20 sm:px-6 md:pt-20 lg:grid-cols-[1.1fr_1fr] lg:pb-28">
        <Reveal>
          <Image src="/brand/app-icon.png" alt="" width={84} height={84} priority className="rounded-[19px] shadow-[8px_8px_20px_var(--shade),-6px_-6px_16px_var(--hl)]" />
          <p className="mt-7 text-sm font-semibold text-ink-soft">{t.eyebrow}</p>
          <h1 className="mt-3 text-5xl leading-[1.02] font-bold tracking-tight sm:text-6xl lg:text-7xl">{t.title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{t.body}</p>
          <div className="mt-9">
            <CtaWithQr lang={lang} />
          </div>
        </Reveal>
        <div className="relative flex justify-center">
          <HeroFloat lang={lang}>
            <Phone label={t.phoneLabel}>
              <HomeScreen lang={lang} />
            </Phone>
          </HeroFloat>
        </div>
      </div>
    </section>
  );
}

export function Problem({ lang }: { lang: Lang }) {
  const t = getDict(lang).home.problem;
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal className="max-w-2xl">
        <Kicker>{t.kicker}</Kicker>
        <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{t.title}</h2>
        <p className="mt-5 text-lg text-ink-soft">{t.body}</p>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {t.cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08} className="soft rounded-[1.75rem] p-7">
            <span aria-hidden className="soft-in grid h-14 w-14 place-items-center rounded-2xl text-2xl">
              {c.emoji}
            </span>
            <h3 className="mt-5 text-xl font-bold">{c.title}</h3>
            <p className="mt-2 leading-relaxed text-ink-soft">{c.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Steps({ lang }: { lang: Lang }) {
  const t = getDict(lang).home.steps;
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal className="text-center">
        <Kicker>{t.kicker}</Kicker>
        <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{t.title}</h2>
      </Reveal>
      <div role="list" className="mt-12 grid gap-6 md:grid-cols-3">
        {t.items.map((s, i) => (
          <Reveal key={s.title} role="listitem" delay={i * 0.1} className="soft-in relative rounded-[1.75rem] p-7">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-display ice-gradient grid h-9 w-9 place-items-center rounded-full text-sm font-bold text-white">{i + 1}</span>
                <span aria-hidden className="text-2xl">
                  {s.emoji}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const toneDot = { good: "bg-good", warn: "bg-warn", bad: "bg-bad" } as Record<string, string>;

export function Cold({ lang }: { lang: Lang }) {
  const t = getDict(lang).home.cold;
  return (
    <section id="cold-money" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
        <Reveal>
          <Kicker>{t.kicker}</Kicker>
          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            <span aria-hidden>🧊 </span>
            {t.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">{t.body}</p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-3">
          {t.points.map((p) => (
            <div key={p.title} className="soft-sm flex items-start gap-4 rounded-2xl p-4">
              <span aria-hidden className={`mt-1.5 h-3 w-3 shrink-0 rounded-full ${toneDot[p.tone]}`} />
              <p>
                <span className="font-display font-bold">{p.title}. </span>
                <span className="text-ink-soft">{p.body}</span>
              </p>
            </div>
          ))}
        </Reveal>
      </div>
      <Reveal delay={0.1} className="mt-12">
        <ColdDemo lang={lang} />
      </Reveal>
    </section>
  );
}

function Split({
  kicker,
  title,
  body,
  bullets,
  phone,
  flip,
}: {
  kicker: string;
  title: string;
  body: string;
  bullets: string[];
  phone: React.ReactNode;
  flip?: boolean;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className={`grid items-center gap-14 lg:grid-cols-2 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <Reveal className="flex justify-center">{phone}</Reveal>
        <Reveal delay={0.1}>
          <Kicker>{kicker}</Kicker>
          <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">{body}</p>
          <Bullets items={bullets} />
        </Reveal>
      </div>
    </section>
  );
}

export function Moves({ lang }: { lang: Lang }) {
  const t = getDict(lang).home.moves;
  return (
    <Split
      kicker={t.kicker}
      title={t.title}
      body={t.body}
      bullets={t.bullets}
      phone={
        <Phone label={t.phoneLabel}>
          <MovesScreen lang={lang} />
        </Phone>
      }
    />
  );
}

export function Payday({ lang }: { lang: Lang }) {
  const t = getDict(lang).home.payday;
  return (
    <Split
      flip
      kicker={t.kicker}
      title={t.title}
      body={t.body}
      bullets={t.bullets}
      phone={
        <Phone label={t.phoneLabel}>
          <PaydayScreen lang={lang} />
        </Phone>
      }
    />
  );
}

export function Features({ lang }: { lang: Lang }) {
  const t = getDict(lang).home.features;
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal className="text-center">
        <Kicker>{t.kicker}</Kicker>
        <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{t.title}</h2>
      </Reveal>
      <Reveal delay={0.05} className="soft-in mt-12 rounded-[2rem] px-5 py-10 sm:px-10">
        <Widgets lang={lang} />
        <div className="mt-8 text-center">
          <h3 className="text-xl font-bold">{t.widgets.title}</h3>
          <p className="mt-1 text-ink-soft">{t.widgets.body}</p>
        </div>
      </Reveal>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {t.items.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 0.06} className="soft rounded-[1.75rem] p-6">
            <span aria-hidden className="text-3xl">
              {f.emoji}
            </span>
            <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
            <p className="mt-1.5 leading-relaxed text-ink-soft">{f.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function PrivacyStrip({ lang }: { lang: Lang }) {
  const t = getDict(lang).home.privacy;
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Reveal className="soft grid gap-8 rounded-[2rem] p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <span aria-hidden className="soft-in grid h-14 w-14 place-items-center rounded-2xl text-2xl">
            🔒
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">{t.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">{t.body}</p>
          <Link href={localePath(lang, "/privacy")} className="font-display mt-5 inline-block font-bold text-accent hover:underline">
            {t.link} →
          </Link>
        </div>
        <ul className="grid gap-3">
          {t.items.map((i) => (
            <li key={i} className="soft-in flex items-center gap-3 rounded-2xl px-5 py-4 font-semibold">
              <span aria-hidden className="text-good">
                ✓
              </span>
              {i}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function FinalCta({ lang }: { lang: Lang }) {
  const t = getDict(lang).home.final;
  return (
    <section className="mx-auto max-w-6xl px-4 pt-12 pb-24 sm:px-6">
      <Reveal className="ice-gradient relative overflow-hidden rounded-[2.25rem] px-6 py-14 text-white shadow-[12px_12px_32px_var(--shade),-8px_-8px_24px_var(--hl)] sm:px-14">
        <div aria-hidden className="absolute -top-10 -right-10 text-[11rem] leading-none opacity-20 select-none">
          🧊
        </div>
        <div className="relative max-w-2xl">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">{t.title}</h2>
          <p className="mt-4 text-lg text-white/85">{t.body}</p>
        </div>
        <div className="relative mt-8 rounded-[1.75rem] bg-page p-5 text-ink sm:inline-block sm:pr-8">
          <CtaWithQr lang={lang} />
        </div>
      </Reveal>
    </section>
  );
}
