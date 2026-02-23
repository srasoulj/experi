import { getPageContent } from "@/lib/pages";
import { MarkdownContent } from "@/components/MarkdownContent";

export default async function Contact() {
  const content = await getPageContent("contact");
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <MarkdownContent>{content}</MarkdownContent>
    </div>
  );
}
