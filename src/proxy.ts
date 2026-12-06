import { NextResponse, type NextRequest } from "next/server";
import { isAuthorized } from "@/lib/basic-auth";
import { siteEnv } from "@/lib/env";
import { isUnknownDynamicPath } from "@/lib/known-routes";

const NOINDEX = "noindex, nofollow";

export default function proxy(request: NextRequest) {
  const env = siteEnv();

  if (env === "review") {
    // Credentials are read at runtime and never inlined into the bundle.
    const credentials = { user: process.env.REVIEW_USER, password: process.env.REVIEW_PASSWORD };
    if (!isAuthorized(request.headers.get("authorization"), credentials)) {
      return new NextResponse("Authentication required", {
        status: 401,
        headers: { "WWW-Authenticate": 'Basic realm="Oceania review", charset="UTF-8"', "X-Robots-Tag": NOINDEX },
      });
    }
  }

  // A value no dynamic route has: rewrite to a path with no route, so Next
  // renders the not-found page with a real 404 status.
  const response = isUnknownDynamicPath(request.nextUrl.pathname)
    ? NextResponse.rewrite(new URL("/_not-found-page", request.url))
    : NextResponse.next();
  if (env !== "production") response.headers.set("X-Robots-Tag", NOINDEX);
  return response;
}

export const config = {
  // Pages and server actions only: skip API, Next internals and files with an extension.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
