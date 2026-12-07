import Image from "next/image";
import Link from "next/link";
import { getDict, localePath, type Lang } from "@/i18n";
import { site } from "@/site.config";

export function Footer({ lang }: { lang: Lang }) {
  const t = getDict(lang).footer;
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-3">
          <Image src="/brand/app-icon.png" alt="" width={44} height={44} className="rounded-[10px]" />
          <div>
            <p className="font-display text-lg font-bold">Sweepo</p>
            <p className="text-sm text-ink-soft">{t.tagline}</p>
          </div>
        </div>

        <nav aria-label={t.nav} className="grid grid-cols-1 gap-y-2 text-sm sm:flex sm:flex-wrap sm:gap-6">
          <Link href={localePath(lang, "/support")} className="font-semibold hover:underline">{t.support}</Link>
          <Link href={localePath(lang, "/privacy")} className="font-semibold hover:underline">{t.privacy}</Link>
          <a href={site.appleEulaUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">{t.terms}</a>
          <a href={`mailto:${site.email}`} className="font-semibold break-all hover:underline">{site.email}</a>
        </nav>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-8 text-xs leading-relaxed text-ink-soft sm:px-6">
        © {site.copyrightYear} {site.publisher}. {t.legal}
      </div>
    </footer>
  );
}
