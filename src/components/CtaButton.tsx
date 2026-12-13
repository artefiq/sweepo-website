import Image from "next/image";
import { getDict, type Lang } from "@/i18n";
import { site } from "@/site.config";

function labels(lang: Lang) {
  const t = getDict(lang).cta;
  return site.ctaKind === "testflight"
    ? { long: t.testflight, short: t.testflightShort }
    : { long: t.appstore, short: t.appstoreShort };
}

/** The app's prominent button: an accent capsule that rises off the page and sinks in when pressed. */
export function CtaButton({ lang, size = "lg", short = false }: { lang: Lang; size?: "sm" | "lg"; short?: boolean }) {
  if (site.ctaKind === "appstore") return <AppStoreBadge lang={lang} height={size === "lg" ? 56 : 40} />;
  const sizing = size === "lg" ? "px-7 py-4 text-lg" : "px-4 py-2 text-sm";
  const l = labels(lang);
  return (
    <a
      href={site.ctaUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`font-display ice-gradient inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap text-white shadow-[6px_6px_16px_var(--shade),-4px_-4px_12px_var(--hl)] transition-[transform,box-shadow] hover:-translate-y-0.5 active:translate-y-0 active:shadow-[inset_2px_3px_6px_rgba(0,0,0,0.3)] ${sizing}`}
    >
      <svg viewBox="0 0 24 24" width={size === "lg" ? 20 : 16} height={size === "lg" ? 20 : 16} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="6" y="2" width="12" height="20" rx="3" />
        <path d="M12 7v7M9 11l3 3 3-3" />
      </svg>
      {short ? l.short : l.long}
    </a>
  );
}

/**
 * Apple's "Download on the App Store" badge, unmodified, as Apple's marketing
 * guidelines ask: at least 40 px tall, with clear space of a quarter of its height.
 */
export function AppStoreBadge({ lang, height }: { lang: Lang; height: number }) {
  const t = getDict(lang).cta;
  return (
    <a href={site.ctaUrl} target="_blank" rel="noopener noreferrer" className="inline-block shrink-0" style={{ margin: height / 4 - 4 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/app-store-badge.svg" alt={t.appstore} height={height} width={Math.round(height * 2.99)} style={{ height }} />
    </a>
  );
}

/** Button everywhere; on desktop (fine pointer) a QR code too, since a computer can't install the app. */
export function CtaWithQr({ lang }: { lang: Lang }) {
  const t = getDict(lang).cta;
  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex flex-wrap items-center gap-4 lg:flex-nowrap">
        <CtaButton lang={lang} />
        {/* Hidden in App Store mode until there's an App Store QR (npm run qr once the Apple ID is in). */}
        {site.ctaKind === "testflight" && (
        <div className="soft-sm hidden shrink-0 items-center gap-3 rounded-2xl p-2 pr-4 pointer-fine:flex">
          <Image src="/brand/cta-qr.svg" alt={t.qrAlt} width={64} height={64} className="rounded-lg bg-white p-0.5" unoptimized />
          <p className="max-w-[9rem] text-xs leading-snug text-ink-soft">
            {t.qrHint}
            {site.ctaKind === "testflight" ? t.qrHintBeta : ""}.
          </p>
        </div>
        )}
      </div>
      <p className="pl-2 text-sm text-ink-soft">{t.needs}</p>
    </div>
  );
}
