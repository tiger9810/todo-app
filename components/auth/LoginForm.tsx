'use client'

import { useState } from 'react'
import { signIn } from '@/app/actions/auth'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

export function LoginForm() {
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setIsLoading(true)
    setError(null)

    const result = await signIn(formData)

    if (result?.error) {
      setError(result.error)
      setIsLoading(false)
    }
  }

  return (
    <form action={handleSubmit} className="space-y-4 w-full max-w-md">
      <h2 className="text-2xl font-bold text-center mb-6">ログイン</h2>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <Input
        label="メールアドレス"
        type="email"
        name="email"
        required
        placeholder="example@email.com"
      />

      <Input
        label="パスワード"
        type="password"
        name="password"
        required
        placeholder="••••••••"
      />

      <div className="flex items-center justify-between">
        <Link
          href="/reset-password"
          className="text-sm text-blue-500 hover:underline"
        >
          パスワードを忘れた場合
        </Link>
      </div>

      <Button type="submit" isLoading={isLoading} className="w-full">
        ログイン
      </Button>

      <div className="text-center text-sm">
        <span className="text-gray-600">アカウントをお持ちでない方は </span>
        <Link href="/signup" className="text-blue-500 hover:underline">
          新規登録
        </Link>
      </div>
    </form>
  )
}