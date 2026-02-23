import Link from "next/link";
import { getPageContent } from "@/lib/pages";
import { updatePage } from "../actions";
import { MarkdownHelper } from "@/components/MarkdownHelper";
import type { PageSlug } from "@/lib/pages";

const PAGE_LABELS: Record<PageSlug, string> = {
  about: "About",
  services: "Services",
  contact: "Contact",
};

export default async function AdminPagesPage() {
  const [aboutContent, servicesContent, contactContent] = await Promise.all([
    getPageContent("about"),
    getPageContent("services"),
    getPageContent("contact"),
  ]);

  const pages: { slug: PageSlug; content: string }[] = [
    { slug: "about", content: aboutContent },
    { slug: "services", content: servicesContent },
    { slug: "contact", content: contactContent },
  ];

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-3xl mb-12">Pages</h1>

      <div className="space-y-12">
        {pages.map((page) => (
          <section key={page.slug} className="border-b border-gray-200 pb-12">
            <h2 className="text-xl mb-4">{PAGE_LABELS[page.slug]}</h2>
            <MarkdownHelper />
            <form action={updatePage.bind(null, page.slug)} className="space-y-4">
              <textarea
                name="content"
                rows={12}
                defaultValue={page.content}
                className="w-full px-4 py-2 border border-gray-200 rounded font-mono text-sm"
              />
              <button
                type="submit"
                className="px-6 py-2 bg-black text-white hover:opacity-80 transition-opacity"
              >
                Save {PAGE_LABELS[page.slug]}
              </button>
            </form>
          </section>
        ))}
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <Link
          href="/admin"
          className="text-sm text-gray-500 hover:text-black transition-colors"
        >
          ← Back to admin
        </Link>
      </div>
    </div>
  );
}
