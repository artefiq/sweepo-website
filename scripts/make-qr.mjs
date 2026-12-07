// Regenerates public/brand/cta-qr.svg from site.config's ctaUrl.
// Run after changing the link (e.g. TestFlight -> App Store): npm run qr
import { readFileSync, writeFileSync } from "node:fs";
import QRCode from "qrcode";

const config = readFileSync(new URL("../src/site.config.ts", import.meta.url), "utf8");
const url = config.match(/ctaUrl:\s*"([^"]+)"/)?.[1];
if (!url) throw new Error("ctaUrl not found in src/site.config.ts");

const svg = await QRCode.toString(url, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#000000", light: "#ffffff" } });
writeFileSync(new URL("../public/brand/cta-qr.svg", import.meta.url), svg);
console.log("QR for", url);
