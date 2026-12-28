import { metadataFor } from "@/components/document-layout";
import { DocsPage } from "@/components/docs-page";

export const metadata = metadataFor("zh-CN", "docs");

export default function ChineseDocs() {
  return <DocsPage locale="zh-CN" />;
}
