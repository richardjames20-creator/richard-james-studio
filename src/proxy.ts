import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const BOOK_HOSTS = new Set([
  "theshrinkingtiger.com",
  "www.theshrinkingtiger.com",
]);

export function proxy(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase();
  if (!host || !BOOK_HOSTS.has(host)) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Single-page site: book domain lands on home and scrolls to the tiger section.
  const url = request.nextUrl.clone();
  url.pathname = "/";
  url.searchParams.set("focus", "tiger");
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};
