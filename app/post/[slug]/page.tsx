import Link from "next/link";
import { redirect } from "next/navigation";
import { getPostBySlug } from "@/lib/posts";

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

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

        <div className="prose prose-lg max-w-none">
          {post.content.split("\n\n").map((paragraph, index) => (
            <p key={index} className="leading-relaxed text-gray-800 mb-6">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
}
