import Link from "next/link";
import { getLatestPosts } from "@/lib/posts";

export default async function Home() {
  const latestPosts = await getLatestPosts(3);

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <div className="space-y-16">
        {latestPosts.map((post) => (
          <article key={post.id} className="space-y-3">
            <div className="flex items-baseline gap-4 text-sm text-gray-500">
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

            <h2 className="text-2xl">
              <Link
                href={`/post/${post.slug}`}
                className="hover:opacity-60 transition-opacity"
              >
                {post.title}
              </Link>
            </h2>

            <p className="text-gray-600 leading-relaxed">{post.excerpt}</p>

            <Link
              href={`/post/${post.slug}`}
              className="inline-block text-sm text-black hover:opacity-60 transition-opacity"
            >
              Read more →
            </Link>
          </article>
        ))}
      </div>

      <div className="mt-24 pt-12 border-t border-gray-200">
        <Link
          href="/archive"
          className="text-sm text-gray-500 hover:text-black transition-colors"
        >
          View all posts →
        </Link>
      </div>
    </div>
  );
}
