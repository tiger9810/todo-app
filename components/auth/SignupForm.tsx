'use client'

import { useState } from 'react'
import { signUp } from '@/app/actions/auth'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

export function SignupForm() {
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setIsLoading(true)
    setError(null)
    setSuccess(null)

    const result = await signUp(formData)

    if (result?.error) {
      setError(result.error)
      setIsLoading(false)
    } else if (result?.success) {
      setSuccess(result.message || '登録が完了しました。')
      setIsLoading(false)
    }
  }

  return (
    <form action={handleSubmit} className="space-y-4 w-full max-w-md">
      <h2 className="text-2xl font-bold text-center mb-6">新規登録</h2>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
          {success}
        </div>
      )}

      <Input
        label="表示名（オプション）"
        type="text"
        name="displayName"
        placeholder="山田太郎"
      />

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
        placeholder="6文字以上"
        minLength={6}
      />

      <Button type="submit" isLoading={isLoading} className="w-full">
        登録する
      </Button>

      <div className="text-center text-sm">
        <span className="text-gray-600">既にアカウントをお持ちの方は </span>
        <Link href="/login" className="text-blue-500 hover:underline">
          ログイン
        </Link>
      </div>
    </form>
  )
}