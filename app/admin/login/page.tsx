import { redirect } from "next/navigation";
import { getSessionFromCookie } from "@/lib/auth";
import { login } from "./actions";
import Link from "next/link";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await getSessionFromCookie();
  if (session) {
    redirect("/admin");
  }

  const { error } = await searchParams;

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-3xl mb-12">Admin Login</h1>

      {error && (
        <p className="mb-6 text-red-600 text-sm">Invalid username or password.</p>
      )}

      <form action={login} className="space-y-6 max-w-sm">
        <div>
          <label htmlFor="username" className="block text-sm font-medium mb-2">
            Username
          </label>
          <input
            id="username"
            name="username"
            type="text"
            required
            autoComplete="username"
            className="w-full px-4 py-2 border border-gray-200 rounded"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-2">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="w-full px-4 py-2 border border-gray-200 rounded"
          />
        </div>

        <button
          type="submit"
          className="px-6 py-2 bg-black text-white hover:opacity-80 transition-opacity"
        >
          Log in
        </button>
      </form>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <Link
          href="/"
          className="text-sm text-gray-500 hover:text-black transition-colors"
        >
          ← Back to site
        </Link>
      </div>
    </div>
  );
}
