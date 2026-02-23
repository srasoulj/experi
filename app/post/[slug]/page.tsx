import Link from "next/link";
import { redirect } from "next/navigation";
import { getPostBySlug } from "@/lib/posts";
import { MarkdownContent } from "@/components/MarkdownContent";

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    redirect("/");
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <article className="space-y-8">
        <header className="space-y-4">
          <Link
            href="/"
            className="inline-block text-sm text-gray-500 hover:text-black transition-colors"
          >
            ← Back
          </Link>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl">{post.title}</h1>

            <div className="flex items-center gap-4 text-sm text-gray-500">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </header>

        <MarkdownContent>{post.content}</MarkdownContent>
      </article>
    </div>
  );
}
