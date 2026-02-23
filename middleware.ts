import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifySession, getCookieName } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  if (!path.startsWith("/admin")) {
    return NextResponse.next();
  }

  if (path === "/admin/login") {
    return NextResponse.next();
  }

  const token = request.cookies.get(getCookieName())?.value;
  if (!token) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const username = await verifySession(token);
  if (!username) {
    const response = NextResponse.redirect(new URL("/admin/login", request.url));
    response.cookies.set(getCookieName(), "", { maxAge: 0, path: "/" });
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
