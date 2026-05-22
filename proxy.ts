import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const PROTECTED_PATHS = ["/dashboard", "/historico", "/creditos", "/configuracoes"]

const SESSION_COOKIE =
  process.env.NODE_ENV === "production"
    ? "__Secure-authjs.session-token"
    : "authjs.session-token"

export function proxy(request: NextRequest) {
  if (process.env.SKIP_AUTH === "true") {
    return NextResponse.next()
  }

  const { pathname } = request.nextUrl

  if (PROTECTED_PATHS.some((p) => pathname.startsWith(p))) {
    const sessionToken = request.cookies.get(SESSION_COOKIE)?.value
    if (!sessionToken) {
      return NextResponse.redirect(new URL("/login", request.url))
    }
  }

  if (pathname.startsWith("/api/") && request.method === "POST") {
    const contentLength = request.headers.get("content-length")
    if (contentLength && parseInt(contentLength) > 20 * 1024 * 1024) {
      return NextResponse.json({ error: "Arquivo muito grande. Máximo 20MB." }, { status: 413 })
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/historico/:path*",
    "/creditos/:path*",
    "/configuracoes/:path*",
    "/api/:path*",
  ],
}
