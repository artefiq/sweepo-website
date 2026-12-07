import type { Lang } from "@/i18n";
import { Cold, Features, FinalCta, Hero, Moves, Payday, PrivacyStrip, Problem, Steps } from "../home/Sections";

export function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <Hero lang={lang} />
      <Problem lang={lang} />
      <Steps lang={lang} />
      <Cold lang={lang} />
      <Moves lang={lang} />
      <Payday lang={lang} />
      <Features lang={lang} />
      <PrivacyStrip lang={lang} />
      <FinalCta lang={lang} />
    </>
  );
}
