// ButtonHTMLAttributes: HTMLで定義されるボタンの属性(type, disabled, onClick, etc.)
// ReactNode: Reactで表示できるすべてのものを表す型(文字列、数値、配列、オブジェクト、関数、コンポーネントなど)
import { ButtonHTMLAttributes, ReactNode } from 'react'

// interface: TypeScriptでデータの形(型)を定義するためのキーワード
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'danger'
  isLoading?: boolean
}

export function Button({
  children,
  // デフォルト値を設定→primaryにする
  variant = 'primary',
  // デフォルト値を設定→falseにする
  isLoading = false,
  className = '',
  // disabled: ボタンが無効化されているかどうか
  disabled,
  // ...props: ボタンの属性を受け取る
  ...props
}: ButtonProps) {
  // baseClasses: ボタンの基本的なスタイル
  const baseClasses = 'px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
  // variantClasses: ボタンのバリエーションによって異なるスタイル
  const variantClasses = {
    primary: 'bg-blue-500 text-white hover:bg-blue-600',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
    danger: 'bg-red-500 text-white hover:bg-red-600',
  }

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? '読み込み中...' : children}
    </button>
  )
}