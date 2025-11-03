import { createClient } from '@/lib/supabase/server'

export default async function Home() {
  const supabase = await createClient()
  
  // Supabase接続テスト
  const { data, error } = await supabase.from('todos').select('count')
  
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Todo List App</h1>
        <p className="text-lg mb-8">環境構築完了！</p>
        
        <div className="bg-gray-100 p-4 rounded-lg">
          <p className="font-semibold">Supabase接続テスト:</p>
          {error ? (
            <p className="text-red-500">エラー: {error.message}</p>
          ) : (
            <p className="text-green-500">✓ 接続成功</p>
          )}
        </div>
        
        <div className="mt-8">
          <a 
            href="/login" 
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
          >
            ログインページへ（次のPhaseで作成）
          </a>
        </div>
      </div>
    </main>
  )
}