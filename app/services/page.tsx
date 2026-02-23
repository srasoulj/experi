import { getPageContent } from "@/lib/pages";
import { MarkdownContent } from "@/components/MarkdownContent";

export default async function Services() {
  const content = await getPageContent("services");
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <MarkdownContent>{content}</MarkdownContent>
    </div>
  );
}
