import Link from "next/link";
import { getPosts } from "@/lib/posts";
import { DeletePostButton } from "@/components/DeletePostButton";

export default async function AdminPostsPage() {
  const posts = await getPosts();

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-3xl">Posts</h1>
        <Link
          href="/admin/posts/new"
          className="px-4 py-2 bg-black text-white text-sm hover:opacity-80 transition-opacity"
        >
          New Post
        </Link>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="flex items-center justify-between p-4 border border-gray-200 rounded"
          >
            <div>
              <h2 className="font-medium">{post.title}</h2>
              <p className="text-sm text-gray-500">
                {post.date} · {post.slug}
              </p>
            </div>
            <div className="flex gap-2">
              <Link
                href={`/admin/posts/${post.id}/edit`}
                className="text-sm text-gray-600 hover:text-black"
              >
                Edit
              </Link>
              <DeletePostButton postId={post.id} />
            </div>
          </div>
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
