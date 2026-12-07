# Sweepo website

The marketing, support and privacy site for [Sweepo](https://testflight.apple.com/join/WwGQdaf5), the lazy budgeting app for iPhone. It's a static Next.js site, deployed on Vercel.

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

1. In `src/site.config.ts`, set `ctaUrl` to the App Store link and `ctaKind` to `"appstore"`.
2. Run `npm run qr` to redraw the QR code (`public/brand/cta-qr.svg`).
3. Set `url` to the real domain if it changed.

## Deploy

Import the GitHub repo in Vercel (framework: Next.js, no settings needed). Every push to `main` deploys. No analytics or cookies: keep it that way, the privacy policy says so.
