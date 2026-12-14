# Sweepo website

The marketing, support and privacy site for [Sweepo](https://apps.apple.com/app/idAPPLE_ID), the lazy budgeting app for iPhone. It's a static Next.js site, deployed on Vercel.

- English at `/`, `/support`, `/privacy`
- Bahasa Indonesia at `/id`, `/id/support`, `/id/privacy`

The Support and Privacy pages are the URLs for App Store Connect.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to out/
```

## Where things live

| What | Where |
|---|---|
| Name, seller, email, site URL, TestFlight/App Store link | `src/site.config.ts` |
| All copy, both languages | `src/i18n/en.ts`, `src/i18n/id.ts` (same shape) |
| Privacy policy text | `src/content/privacy.tsx` |
| Home sections | `src/components/home/` |
| The phone screens (HTML rebuilds of the app, no screenshots) | `src/components/phone/` |
| Soft UI colours and surfaces (`.soft`, `.soft-in`, …) | `src/app/globals.css` |
| Routes: one root layout per language | `src/app/(en)/`, `src/app/(id)/id/` |
| Icon, share images | `src/app/icon.png`, `apple-icon.png`, `(en)/opengraph-image.png`, `(id)/id/opengraph-image.png` |

All amounts on the site are made up.

## When Sweepo hits the App Store

Done on the `app-store-launch` branch: `ctaKind` is `"appstore"`, every download button is Apple's unmodified badge (`public/brand/app-store-badge.svg`), the beta wording, beta FAQ and TestFlight trademark line are gone, the privacy policy has "Crash reports and beta testing" in the past tense, and the support page has a devices FAQ. On launch day:

1. In `src/site.config.ts`, replace `APPLE_ID` in `ctaUrl` with the app's Apple ID (App Store Connect → App Information).
2. Optional: run `npm run qr` for an App Store QR (`public/brand/cta-qr.svg`) and show it again in `CtaWithQr` (`src/components/CtaButton.tsx`), which hides it in App Store mode.
3. Set `privacyEffective` to launch day, and `url` to the real domain if it changed.
4. Merge the branch.

## Deploy

Import the GitHub repo in Vercel (framework: Next.js, no settings needed). Every push to `main` deploys. No analytics or cookies: keep it that way, the privacy policy says so.
