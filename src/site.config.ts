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
  /**
   * The App Store listing. Replace APPLE_ID with the number from App Store Connect →
   * App Information → Apple ID, then run `npm run qr`. Was the TestFlight link
   * (https://testflight.apple.com/join/WwGQdaf5) until launch.
   */
  ctaUrl: "https://apps.apple.com/app/id6843541405",
  ctaKind: "appstore" as "testflight" | "appstore",
  /** Shown on the privacy policy, in each language. Set to launch day. */
  privacyEffective: { en: "13 December 2026", id: "13 Desember 2026" },
  copyrightYear: 2026,
  appleEulaUrl: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
};
