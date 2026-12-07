// Everything that changes when a detail changes lives here.
// After changing ctaUrl, run `npm run qr` to redraw the QR code.

export const site = {
  appName: "Sweepo",
  /** The seller name on the App Store. Must match App Store Connect exactly. */
  publisher: "Ahmad Taufiq Hidayat",
  /** Temporary contact address until Sweepo has its own. */
  email: "hi.fiqdev@gmail.com",
  /** Public URL of this site, for social previews and the sitemap. Change when the Vercel or custom domain is known. */
  url: "https://sweepo-website.vercel.app",
  /** Swap for the App Store link at launch, set `ctaKind` to "appstore", then run `npm run qr`. */
  ctaUrl: "https://testflight.apple.com/join/WwGQdaf5",
  ctaKind: "testflight" as "testflight" | "appstore",
  /** Shown on the privacy policy, in each language. */
  privacyEffective: { en: "7 December 2026", id: "7 Desember 2026" },
  copyrightYear: 2026,
  appleEulaUrl: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
};
