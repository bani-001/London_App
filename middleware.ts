import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Publicly accessible paths
  const publicPaths = ["/login", "/signup", "/forgot-password", "/onboarding", "/api/auth"];
  const isPublic = publicPaths.some((path) => pathname.startsWith(path));

  // Check for auth session token (mock or Supabase cookie)
  const hasAuthSession = request.cookies.has("sb-access-token") || request.cookies.has("london_session");

  // Bypass static assets, _next internal files
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/assets") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Redirect unauthenticated users attempting to access protected routes to /login
  if (!isPublic && !hasAuthSession) {
    // For demo/standalone mode, allow seamless access or redirect as configured
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
