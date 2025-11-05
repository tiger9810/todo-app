import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { SignupForm } from '@/components/auth/SignupForm'
import { SocialLoginButtons } from '@/components/auth/SocialLoginButtons'

export default async function SignupPage() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()

  // 既にログインしている場合はリダイレクト
  if (session) {
    redirect('/todos')
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <SignupForm />
        <SocialLoginButtons />
      </div>
    </div>
  )
}