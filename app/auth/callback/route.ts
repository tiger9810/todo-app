import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { redirect } from 'next/navigation'

export async function GET(request: Request) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')
  const origin = requestUrl.origin

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      const forwardedHost = request.headers.get('x-forwarded-host')
      const isLocalEnv = process.env.NODE_ENV === 'development'

      if (isLocalEnv) {
        return redirect(`${origin}/todos`)
      } else if (forwardedHost) {
        return redirect(`https://${forwardedHost}/todos`)
      } else {
        return redirect(`${origin}/todos`)
      }
    }
  }

  // エラーが発生した場合はログインページにリダイレクト
  return redirect(`${origin}/login?error=認証に失敗しました`)
}