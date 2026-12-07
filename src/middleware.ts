import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { isUnprefixedLegalPath } from "./lib/legal/routes";

const handleI18n = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  if (isUnprefixedLegalPath(request.nextUrl.pathname)) {
    return NextResponse.next();
  }

  return handleI18n(request);
}

export const config = {
  matcher: [
    // Match all pathnames except for
    // - /api (API routes)
    // - /_next (Next.js internals)
    // - /studio (Sanity Studio)
    // - /_vercel (Vercel internals)
    // - Static files (e.g. /favicon.ico)
    "/((?!api|_next|studio|_vercel|.*\\..*).*)",
  ],
};
