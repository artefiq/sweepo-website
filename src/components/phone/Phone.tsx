/** A CSS iPhone with Sweepo's soft page as its screen. The screen is a picture to assistive tech: `label` describes it. */
export function Phone({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <figure role="img" aria-label={label} className={`relative w-[288px] shrink-0 select-none ${className}`}>
      <div className="relative rounded-[3rem] bg-phone p-[9px] shadow-[18px_24px_48px_-12px_var(--shade),-10px_-10px_30px_var(--hl),inset_0_0_0_1.5px_rgba(255,255,255,0.12)]">
        <div className="relative aspect-[1206/2622] overflow-hidden rounded-[2.5rem] bg-page text-ink">
          <StatusBar />
          <div className="absolute inset-x-0 top-[46px] bottom-0">{children}</div>
          {/* Home indicator */}
          <div className="absolute bottom-[7px] left-1/2 h-[4px] w-[96px] -translate-x-1/2 rounded-full bg-ink/80" />
        </div>
      </div>
    </figure>
  );
}

function StatusBar() {
  return (
    <div className="absolute inset-x-0 top-0 z-10 flex h-[46px] items-center justify-between px-[26px] pt-[4px] text-[13px] font-semibold">
      <span className="font-display">9:41</span>
      <span className="absolute top-[10px] left-1/2 h-[26px] w-[88px] -translate-x-1/2 rounded-full bg-black" />
      <span className="flex items-center gap-[5px]">
        <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor" aria-hidden>
          <rect x="0" y="6" width="3" height="4" rx="1" />
          <rect x="4.3" y="4" width="3" height="6" rx="1" />
          <rect x="8.6" y="2" width="3" height="8" rx="1" />
          <rect x="12.9" y="0" width="3" height="10" rx="1" />
        </svg>
        <svg width="22" height="11" viewBox="0 0 22 11" fill="none" aria-hidden>
          <rect x="0.5" y="0.5" width="18" height="10" rx="3" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="13" height="7" rx="1.6" fill="currentColor" />
          <rect x="19.8" y="3.5" width="1.6" height="4" rx="0.8" fill="currentColor" opacity="0.4" />
        </svg>
      </span>
    </div>
  );
}

/** The large "Sweepo" title on the same row as the ••• button, as on Home. */
export function NavTitle({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between px-[18px] pt-[6px] pb-[12px]">
      <span className="font-display text-[26px] leading-none font-bold">{title}</span>
      <span className="soft-xs grid h-[30px] w-[30px] place-items-center rounded-full text-ink-soft">
        <svg width="14" height="4" viewBox="0 0 14 4" fill="currentColor" aria-hidden>
          <circle cx="2" cy="2" r="1.6" />
          <circle cx="7" cy="2" r="1.6" />
          <circle cx="12" cy="2" r="1.6" />
        </svg>
      </span>
    </div>
  );
}

/** A section heading inside the phone ("Move money", "Pockets"). */
export function ScreenSection({ title }: { title: string }) {
  return <p className="px-[4px] pb-[8px] text-[14px] font-semibold text-ink-soft">{title}</p>;
}
