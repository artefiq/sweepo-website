"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ThemeToggle } from "./ThemeToggle";
import { AppStoreBadge } from "./CtaButton";
import { getDict, localePath, stripLang, type Lang } from "@/i18n";
import { site } from "@/site.config";

function isActive(pathname: string, href: string) {
  const p = pathname.replace(/\/$/, "") || "/";
  return href === "/" || href === "/id" ? p === href : p.startsWith(href);
}

function CtaPill({ lang }: { lang: Lang }) {
  const t = getDict(lang).cta;
  if (site.ctaKind === "appstore") return <AppStoreBadge lang={lang} height={40} />;
  return (
    <a
      href={site.ctaUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="font-display ice-gradient inline-flex items-center rounded-full px-4 py-2 text-sm font-bold whitespace-nowrap text-white shadow-[3px_3px_8px_var(--shade),-2px_-2px_6px_var(--hl)]"
    >
      {site.ctaKind === "testflight" ? t.testflightShort : t.appstoreShort}
    </a>
  );
}

/** EN / ID. Links to the same page in the other language. */
function LangSwitch({ lang, pathname }: { lang: Lang; pathname: string }) {
  const t = getDict(lang).nav;
  const base = stripLang(pathname);
  return (
    <div role="group" aria-label={t.language} className="soft-in flex items-center rounded-full p-1 text-xs font-bold">
      {(["en", "id"] as const).map((l) => {
        const on = l === lang;
        return on ? (
          <span key={l} aria-current="true" className="font-display soft-xs rounded-full px-2.5 py-1 text-ink">
            {l.toUpperCase()}
          </span>
        ) : (
          <a key={l} href={localePath(l, base)} hrefLang={l} lang={l} title={t.switchTo} className="font-display rounded-full px-2.5 py-1 text-ink-soft hover:text-ink">
            {l.toUpperCase()}
          </a>
        );
      })}
    </div>
  );
}

export function Header({ lang }: { lang: Lang }) {
  const t = getDict(lang).nav;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links = [
    { href: localePath(lang, "/"), label: t.home },
    { href: localePath(lang, "/support"), label: t.support },
    { href: localePath(lang, "/privacy"), label: t.privacy },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link href={localePath(lang, "/")} className="font-display flex items-center gap-2.5 text-lg font-bold tracking-tight" onClick={() => setOpen(false)}>
          <Image src="/brand/app-icon.png" alt="" width={34} height={34} className="rounded-[8px]" priority />
          Sweepo
        </Link>

        <nav aria-label={t.main} className="ml-auto hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(pathname, l.href) ? "page" : undefined}
              className={`font-display rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                isActive(pathname, l.href) ? "soft-in-xs text-ink" : "text-ink-soft hover:text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2.5 md:ml-3">
          <LangSwitch lang={lang} pathname={pathname} />
          <div className="hidden lg:block">
            <ThemeToggle lang={lang} />
          </div>
          <div className="hidden sm:block">
            <CtaPill lang={lang} />
          </div>
          <button
            type="button"
            className="soft-xs grid h-10 w-10 place-items-center rounded-full md:hidden"
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label={t.main}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line md:hidden"
          >
            <div className="flex flex-col gap-2 px-4 py-4">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(pathname, l.href) ? "page" : undefined}
                  className={`font-display rounded-2xl px-4 py-3 text-base font-semibold ${isActive(pathname, l.href) ? "soft-in" : "text-ink-soft"}`}
                >
                  {l.label}
                </Link>
              ))}
              <div className="flex items-center justify-between gap-3 pt-2">
                <ThemeToggle lang={lang} />
                <div className="sm:hidden">
                  <CtaPill lang={lang} />
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
