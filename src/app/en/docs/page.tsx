import { metadataFor } from "@/components/document-layout";
import { DocsPage } from "@/components/docs-page";

export const metadata = metadataFor("en", "docs");

export default function EnglishDocs() {
  return <DocsPage locale="en" />;
}
