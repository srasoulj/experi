"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="border-b border-gray-200">
      <div className="max-w-2xl mx-auto px-6 py-8">
        <nav className="flex items-center justify-between">
          <Link
            href="/"
            className="text-xl tracking-tight hover:opacity-60 transition-opacity"
          >
            Your Name
          </Link>

          <div className="flex gap-8">
            <Link
              href="/about"
              className={`text-sm tracking-wide transition-opacity ${
                isActive("/about") ? "opacity-100" : "opacity-50 hover:opacity-100"
              }`}
            >
              About
            </Link>
            <Link
              href="/services"
              className={`text-sm tracking-wide transition-opacity ${
                isActive("/services")
                  ? "opacity-100"
                  : "opacity-50 hover:opacity-100"
              }`}
            >
              Services
            </Link>
            <Link
              href="/contact"
              className={`text-sm tracking-wide transition-opacity ${
                isActive("/contact")
                  ? "opacity-100"
                  : "opacity-50 hover:opacity-100"
              }`}
            >
              Contact
            </Link>
            <Link
              href="/admin"
              className={`text-sm tracking-wide transition-opacity ${
                pathname?.startsWith("/admin")
                  ? "opacity-100"
                  : "opacity-50 hover:opacity-100"
              }`}
            >
              Admin
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
