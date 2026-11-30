import { NextResponse } from "next/server";

export function middleware(request) {
  const host = request.headers.get("host")?.split(":")[0].toLowerCase();
  if (host !== "nicholasegner.com" || !["GET", "HEAD"].includes(request.method)) {
    return NextResponse.next();
  }

  const destination = new URL("https://www.nicholasegner.com");
  destination.pathname = request.nextUrl.pathname;
  destination.search = request.nextUrl.search;

  return NextResponse.redirect(destination, 301);
}

export const config = {
  matcher: "/((?!api(?:/|$)|_next(?:/|$)).*)",
};
