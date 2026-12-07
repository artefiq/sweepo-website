import { getDict, type Lang } from "@/i18n";
import { site } from "@/site.config";
import { PrivacyBody, privacyToc } from "@/content/privacy";
import { Reveal } from "../motion";

export function PrivacyPage({ lang }: { lang: Lang }) {
  const t = getDict(lang).privacy;
  return (
    <div className="page-glow">
      <article className="mx-auto max-w-3xl px-4 pt-14 pb-24 sm:px-6 md:pt-20">
        <Reveal>
          <p className="font-display text-sm font-bold tracking-widest text-accent uppercase">{t.kicker}</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-4 text-ink-soft">
            {t.effective} {site.privacyEffective[lang]}
          </p>
          {t.precedence && <p className="mt-2 text-sm text-ink-soft">{t.precedence}</p>}
        </Reveal>

        <Reveal delay={0.1} className="soft mt-10 rounded-[1.75rem] p-6 sm:p-8" id="summary">
          <h2 className="text-xl font-bold">{t.shortTitle}</h2>
          <ul className="mt-4 space-y-3">
            {t.short.map((s) => (
              <li key={s} className="flex gap-3">
                <span aria-hidden className="ice-gradient mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <nav aria-label={t.tocTitle} className="soft-in mt-8 rounded-3xl p-6">
          <p className="font-display font-bold">{t.tocTitle}</p>
          <ol className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
            {privacyToc[lang].map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-ink-soft hover:text-ink hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="prose-legal mt-6">
          <PrivacyBody lang={lang} />
        </div>
      </article>
    </div>
  );
}
