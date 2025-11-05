import { InputHTMLAttributes, forwardRef } from 'react'

// interface: TypeScriptでデータの形(型)を定義するためのキーワード
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  // label: ラベルテキスト
  label?: string
  // error: エラーメッセージ
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  // label, error, className = '', ...props: フォームの属性を受け取る
  // ref: フォームの要素を参照するためのref
  ({ label, error, className = '', ...props }, ref) => {
    // フォームの要素を返す
    return (

      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {label}
          </label>
        )}
        
        <input
          ref={ref}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            error ? 'border-red-500' : 'border-gray-300'
          } ${className}`}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-red-500">{error}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'