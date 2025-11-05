import { createClient } from '@/lib/supabase/middleware'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const res = NextResponse.next()
  const supabase = await createClient(request, res)

  const {
    data: { session },
  } = await supabase.auth.getSession()

  // 認証が必要なページ（/todos など）
  if (request.nextUrl.pathname.startsWith('/todos')) {
    if (!session) {
      const redirectUrl = request.nextUrl.clone()
      redirectUrl.pathname = '/login'
      redirectUrl.searchParams.set('redirectedFrom', request.nextUrl.pathname)
      return NextResponse.redirect(redirectUrl)
    }
  }

  // 認証ページにアクセスした場合、ログイン済みならリダイレクト
  if (request.nextUrl.pathname.startsWith('/login') || 
      request.nextUrl.pathname.startsWith('/signup')) {
    if (session) {
      return NextResponse.redirect(new URL('/todos', request.url))
    }
  }

  return res
}

export const config = {
  matcher: [
    '/todos/:path*',
    '/login',
    '/signup',
    '/signup',
    '/auth/callback',
  ],
}