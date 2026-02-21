import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <div className="text-center space-y-6">
        <h1 className="text-3xl">404</h1>
        <p className="text-gray-600">This page doesn&apos;t exist.</p>
        <Link
          href="/"
          className="inline-block text-sm text-black hover:opacity-60 transition-opacity"
        >
          ← Go home
        </Link>
      </div>
    </div>
  );
}
