import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(request) {
  const token = request.cookies.get("scoop_session")?.value;
  const isAdminArea = request.nextUrl.pathname.startsWith("/admin");
  const loginUrl = new URL("/login", request.url);
  if (!token) {
    loginUrl.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
  try {
    const secret = process.env.AUTH_SECRET;
    if (!secret || secret.length < 32) throw new Error("Missing auth secret");
    const { payload } = await jwtVerify(token, new TextEncoder().encode(secret));
    if (isAdminArea && payload.role !== "admin") return NextResponse.redirect(new URL("/", request.url));
    return NextResponse.next();
  } catch {
    const response = NextResponse.redirect(loginUrl);
    response.cookies.set("scoop_session", "", { path: "/", maxAge: 0 });
    return response;
  }
}

export const config = { matcher: ["/admin/:path*"] };
