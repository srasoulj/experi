import { getPageContent } from "@/lib/pages";
import { MarkdownContent } from "@/components/MarkdownContent";

export default async function About() {
  const content = await getPageContent("about");
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <MarkdownContent>{content}</MarkdownContent>
    </div>
  );
}
