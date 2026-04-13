import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token")?.value;

  // 1. If trying to access /admin
  if (pathname.startsWith("/admin")) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    try {
      // 2. Verify the token using jose
      const secret = new TextEncoder().encode(process.env.JWT_SECRET);
      await jwtVerify(token, secret);
      return NextResponse.next();
    } catch (error) {
      // 3. If verification fails (expired/wrong secret), kick to login
      console.error("Middleware Auth Error:", error.message);
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.delete("token"); // Clean up the bad token
      return response;
    }
  }

  // 4. If logged in, don't let them see the login page again
  if (pathname === "/login" && token) {
    try {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET);
      await jwtVerify(token, secret);
      return NextResponse.redirect(new URL("/admin", request.url));
    } catch (e) {
      return NextResponse.next();
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/login"],
};