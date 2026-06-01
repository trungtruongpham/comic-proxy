import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

/**
 * Ensures redirectTo is a safe relative path.
 * Rejects absolute URLs and protocol-relative URLs (e.g. //evil.com).
 */
function safeRedirectPath(path: string | null | undefined): string {
  if (!path) return "/"
  if (!path.startsWith("/") || path.startsWith("//")) return "/"
  return path
}

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { pathname, search } = request.nextUrl

  if (!user && pathname !== "/login") {
    // Build a clean login URL — cloning request.nextUrl would leak the original
    // page's query params (e.g. ?page=2) into the login URL as noise.
    const loginUrl = new URL("/login", request.url)
    loginUrl.searchParams.set("redirectTo", pathname + search)
    return NextResponse.redirect(loginUrl)
  }

  if (user && pathname === "/login") {
    const redirectTo = safeRedirectPath(
      request.nextUrl.searchParams.get("redirectTo")
    )
    const redirectResponse = NextResponse.redirect(
      new URL(redirectTo, request.url)
    )
    // Propagate any refreshed session cookies to the redirect response
    supabaseResponse.cookies.getAll().forEach((cookie) => {
      redirectResponse.cookies.set(cookie.name, cookie.value, cookie)
    })
    return redirectResponse
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
