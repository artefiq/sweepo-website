import { Nunito } from "next/font/google";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Providers } from "./Providers";
import { getDict, type Lang } from "@/i18n";
import "@/app/globals.css";

// A rounded fallback for devices without SF Pro Rounded. Self-hosted at build time,
// so visitors' browsers never contact Google.
const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"], weight: ["400", "600", "700", "800", "900"] });

// Applies the saved theme before the first paint, so there is no flash.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

/** The <html> document shared by both languages. Each language has its own root layout. */
export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = getDict(lang);
  return (
    <html lang={lang} className={`${nunito.variable} h-full`} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- this is the root layout's <html>, shared by both languages */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-page"
          >
            {t.nav.skip}
          </a>
          <Header lang={lang} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer lang={lang} />
        </Providers>
      </body>
    </html>
  );
}
