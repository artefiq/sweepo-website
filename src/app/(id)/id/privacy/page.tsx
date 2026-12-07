import { PrivacyPage } from "@/components/pages/PrivacyPage";
import { getDict } from "@/i18n";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("id", "/privacy", getDict("id").privacy.meta);

export default function Page() {
  return <PrivacyPage lang="id" />;
}
