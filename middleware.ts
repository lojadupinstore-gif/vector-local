import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const PROTECTED_PATHS = ["/dashboard", "/historico", "/creditos", "/configuracoes"]

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Proteção de rotas do dashboard
  if (PROTECTED_PATHS.some((p) => pathname.startsWith(p))) {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.redirect(new URL("/login", request.url))
    }
  }

  // Limite de upload: 20MB
  if (pathname.startsWith("/api/") && request.method === "POST") {
    const contentLength = request.headers.get("content-length")
    if (contentLength && parseInt(contentLength) > 20 * 1024 * 1024) {
      return NextResponse.json({ error: "Arquivo muito grande. Máximo 20MB." }, { status: 413 })
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/historico/:path*", "/creditos/:path*", "/configuracoes/:path*", "/api/:path*"],
}
