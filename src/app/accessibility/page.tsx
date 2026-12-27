import { InformationPage } from "@/components/editorial/InformationPage";
import { legalContent } from "@/content/legal";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Accessibility",
  description:
    "Using keyboard navigation, reduced motion and the interactive One Health emblem on the COHDEI website.",
  path: "/accessibility/",
});

export default function AccessibilityPage() {
  return <InformationPage content={legalContent.accessibility} />;
}
