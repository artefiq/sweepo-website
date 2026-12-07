import { SupportPage } from "@/components/pages/SupportPage";
import { getDict } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "/support", getDict("en").support.meta);

export default function Page() {
  return <SupportPage lang="en" />;
}
