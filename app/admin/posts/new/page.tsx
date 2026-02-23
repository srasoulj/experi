import Link from "next/link";
import { createPost } from "../../actions";
import { MarkdownHelper } from "@/components/MarkdownHelper";

export default function NewPostPage() {
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-3xl mb-12">New Post</h1>

      <form action={createPost} className="space-y-6">
        <div>
          <label htmlFor="slug" className="block text-sm font-medium mb-2">
            Slug (URL path)
          </label>
          <input
            id="slug"
            name="slug"
            type="text"
            required
            placeholder="my-post-slug"
            className="w-full px-4 py-2 border border-gray-200 rounded"
          />
        </div>

        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-2">
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            className="w-full px-4 py-2 border border-gray-200 rounded"
          />
        </div>

        <div>
          <label htmlFor="date" className="block text-sm font-medium mb-2">
            Date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            defaultValue={today}
            className="w-full px-4 py-2 border border-gray-200 rounded"
          />
        </div>

        <div>
          <label htmlFor="excerpt" className="block text-sm font-medium mb-2">
            Excerpt
          </label>
          <textarea
            id="excerpt"
            name="excerpt"
            rows={2}
            required
            className="w-full px-4 py-2 border border-gray-200 rounded"
          />
        </div>

        <div>
          <label htmlFor="content" className="block text-sm font-medium mb-2">
            Content (Markdown)
          </label>
          <MarkdownHelper />
          <textarea
            id="content"
            name="content"
            rows={16}
            required
            className="w-full px-4 py-2 border border-gray-200 rounded font-mono text-sm"
          />
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="px-6 py-2 bg-black text-white hover:opacity-80 transition-opacity"
          >
            Create Post
          </button>
          <Link
            href="/admin/posts"
            className="px-6 py-2 border border-gray-200 hover:border-gray-400 transition-colors"
          >
            Cancel
          </Link>
        </div>
      </form>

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
