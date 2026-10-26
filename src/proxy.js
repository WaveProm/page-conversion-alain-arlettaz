import { NextResponse } from "next/server";

export const proxy = (request) => {
  const { pathname, search } = request.nextUrl;
  if (pathname === "/merci" && search === "") return NextResponse.next();

  const bareThanks = NextResponse.redirect(new URL("/merci", request.url), 307);
  bareThanks.headers.set("Referrer-Policy", "no-referrer");
  return bareThanks;
};

export const config = { matcher: ["/confirmation", "/merci"] };
