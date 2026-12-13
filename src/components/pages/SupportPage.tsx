import Image from "next/image";
import { getDict, type Lang } from "@/i18n";
import { site } from "@/site.config";
import { CopyEmail } from "../CopyEmail";
import { CtaWithQr } from "../CtaButton";
import { Reveal } from "../motion";

export function SupportPage({ lang }: { lang: Lang }) {
  const t = getDict(lang).support;
  const [before, after] = t.contactBody.split("{email}");
  return (
    <div className="page-glow">
      <div className="mx-auto max-w-3xl px-4 pt-14 pb-24 sm:px-6 md:pt-20">
        <Reveal className="flex flex-col items-start gap-5">
          <Image src="/brand/app-icon.png" alt="" width={72} height={72} className="rounded-[16px] shadow-[6px_6px_16px_var(--shade),-4px_-4px_12px_var(--hl)]" />
          <p className="font-display text-sm font-bold tracking-widest text-accent uppercase">{t.kicker}</p>
          <h1 className="-mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{t.title}</h1>
          <p className="text-lg text-ink-soft">{t.body}</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href={`mailto:${site.email}`} className="font-display ice-gradient rounded-full px-6 py-3.5 font-bold break-all text-white shadow-[6px_6px_16px_var(--shade),-4px_-4px_12px_var(--hl)]">
              {site.email}
            </a>
            <CopyEmail email={site.email} labels={t} />
          </div>
        </Reveal>

        <h2 className="mt-16 text-2xl font-bold">{t.faqTitle}</h2>
        <div className="mt-6 flex flex-col gap-4">
          {t.faqs.map((f) => (
            <details key={f.q} className="soft-sm group rounded-2xl px-5 py-4 open:shadow-[inset_4px_4px_8px_var(--shade),inset_-3px_-3px_7px_var(--hl)]">
              <summary className="font-display flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="text-accent transition-transform group-open:rotate-45">＋</span>
              </summary>
              <p className="mt-3 leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          <div className="soft rounded-[1.75rem] p-6">
            <h2 className="text-xl font-bold">{t.contactTitle}</h2>
            <p className="mt-2 leading-relaxed text-ink-soft">
              {before}
              <a href={`mailto:${site.email}`} className="font-semibold break-all text-accent underline underline-offset-2">{site.email}</a>
              {after}
            </p>
          </div>
          <div className="soft rounded-[1.75rem] p-6">
            <h2 className="text-xl font-bold">{t.feedbackTitle}</h2>
            <p className="mt-2 leading-relaxed text-ink-soft">{t.feedbackBody}</p>
          </div>
        </div>

        <div className="mt-14">
          <CtaWithQr lang={lang} />
        </div>
      </div>
    </div>
  );
}
