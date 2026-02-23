import Link from "next/link";
import { getPosts } from "@/lib/posts";

export default async function Archive() {
  const posts = await getPosts();
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-3xl mb-12">Archive</h1>

      <div className="space-y-8">
        {posts.map((post) => (
          <article key={post.id} className="group">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
              <time
                dateTime={post.date}
                className="text-sm text-gray-500 sm:w-32 flex-shrink-0"
              >
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </time>

              <Link
                href={`/post/${post.slug}`}
                className="hover:opacity-60 transition-opacity"
              >
                {post.title}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
