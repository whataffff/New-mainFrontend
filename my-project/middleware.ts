import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const BLOCKED_ADMIN_PATHS = new Set([
  "/admin",
  "/adminCreateNewStairsForBlockProjects",
]);

export function middleware(request: NextRequest) {
  if (BLOCKED_ADMIN_PATHS.has(request.nextUrl.pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/not-found";
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};
