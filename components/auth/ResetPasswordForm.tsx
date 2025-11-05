'use client'

import { useState } from 'react'
import { resetPassword, updatePassword } from '@/app/actions/auth'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

export function ResetPasswordForm() {
  const searchParams = useSearchParams()
  const isResetMode = !searchParams.get('code') // リセット要求モード

  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  async function handleRequestReset(formData: FormData) {
    setIsLoading(true)
    setError(null)
    setSuccess(null)

    const result = await resetPassword(formData)

    if (result?.error) {
      setError(result.error)
      setIsLoading(false)
    } else if (result?.success) {
      setSuccess(result.message || 'リセットメールを送信しました。')
      setIsLoading(false)
    }
  }

  async function handleUpdatePassword(formData: FormData) {
    setIsLoading(true)
    setError(null)

    const result = await updatePassword(formData)

    if (result?.error) {
      setError(result.error)
      setIsLoading(false)
    }
  }

  if (isResetMode) {
    return (
      <form action={handleRequestReset} className="space-y-4 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">パスワードリセット</h2>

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

        <p className="text-sm text-gray-600 mb-4">
          登録済みのメールアドレスを入力してください。パスワードリセット用のリンクを送信します。
        </p>

        <Input
          label="メールアドレス"
          type="email"
          name="email"
          required
          placeholder="example@email.com"
        />

        <Button type="submit" isLoading={isLoading} className="w-full">
          リセットメールを送信
        </Button>

        <div className="text-center text-sm">
          <Link href="/login" className="text-blue-500 hover:underline">
            ログインページに戻る
          </Link>
        </div>
      </form>
    )
  }

  // パスワード更新モード
  return (
    <form action={handleUpdatePassword} className="space-y-4 w-full max-w-md">
      <h2 className="text-2xl font-bold text-center mb-6">新しいパスワードを設定</h2>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <Input
        label="新しいパスワード"
        type="password"
        name="password"
        required
        placeholder="6文字以上"
        minLength={6}
      />

      <Input
        label="パスワード確認"
        type="password"
        name="confirmPassword"
        required
        placeholder="再度入力してください"
        minLength={6}
      />

      <Button type="submit" isLoading={isLoading} className="w-full">
        パスワードを更新
      </Button>
    </form>
  )
}