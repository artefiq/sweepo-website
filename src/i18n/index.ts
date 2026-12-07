import { en, type Dict } from "./en";
import { id } from "./id";

export type Lang = "en" | "id";
export type { Dict };

const dicts: Record<Lang, Dict> = { en, id };

export function getDict(lang: Lang): Dict {
  return dicts[lang];
}

/** A site path in the given language: English at the root, Indonesian under /id. */
export function localePath(lang: Lang, path: string): string {
  if (lang === "en") return path;
  return path === "/" ? "/id" : `/id${path}`;
}

/** The same page in the other language. */
export function stripLang(pathname: string): string {
  const p = pathname.replace(/\/$/, "") || "/";
  if (p === "/id") return "/";
  return p.startsWith("/id/") ? p.slice(3) : p;
}

/** Rp with dot thousands, the way Sweepo shows rupiah: Rp612.000, −Rp40.000. */
export function rp(n: number, signed = false): string {
  const abs = Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const sign = n < 0 ? "−" : signed && n > 0 ? "+" : "";
  return `${sign}Rp${abs}`;
}
