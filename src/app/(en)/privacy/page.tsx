import { PrivacyPage } from "@/components/pages/PrivacyPage";
import { getDict } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "/privacy", getDict("en").privacy.meta);

export default function Page() {
  return <PrivacyPage lang="en" />;
}
