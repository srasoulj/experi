import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-3xl mb-12">Admin</h1>

      <div className="space-y-6">
        <Link
          href="/admin/posts"
          className="block p-6 border border-gray-200 rounded hover:border-gray-400 transition-colors"
        >
          <h2 className="text-xl mb-2">Posts</h2>
          <p className="text-sm text-gray-600">
            Add, edit, and delete blog posts. Markdown supported.
          </p>
        </Link>

        <Link
          href="/admin/pages"
          className="block p-6 border border-gray-200 rounded hover:border-gray-400 transition-colors"
        >
          <h2 className="text-xl mb-2">Pages</h2>
          <p className="text-sm text-gray-600">
            Edit About, Services, and Contact page content. Markdown supported.
          </p>
        </Link>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200 flex justify-between items-center">
        <Link
          href="/"
          className="text-sm text-gray-500 hover:text-black transition-colors"
        >
          ← Back to site
        </Link>
        <Link
          href="/admin/logout"
          className="text-sm text-gray-500 hover:text-black transition-colors"
        >
          Log out
        </Link>
      </div>
    </div>
  );
}
