import { RootShell } from "@/components/RootShell";
import { rootMetadata } from "@/lib/metadata";

export { viewport } from "@/lib/metadata";
export const metadata = rootMetadata("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
