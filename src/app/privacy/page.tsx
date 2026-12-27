import { InformationPage } from "@/components/editorial/InformationPage";
import { legalContent } from "@/content/legal";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Privacy",
  description:
    "How the COHDEI website handles your information and what happens when you follow links to other services.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return <InformationPage content={legalContent.privacy} />;
}
