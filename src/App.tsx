import { Omikuji } from "@/components/omikuji"

function App() {
  return (
    <main className="min-h-screen bg-[#FFF8DC] relative overflow-hidden">
      {/* 背景の和柄パターン */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%238B0000' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* ヘッダー装飾 */}
      <div className="relative z-10 pt-8 pb-4">
        <div className="flex justify-center gap-4 mb-4">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#B8860B] flex items-center justify-center shadow-lg">
            <span className="text-[#FFF8DC] text-lg md:text-xl">吉</span>
          </div>
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#8B0000] flex items-center justify-center shadow-lg border-2 border-[#B8860B]">
            <span className="text-[#B8860B] text-xl md:text-2xl">福</span>
          </div>
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#B8860B] flex items-center justify-center shadow-lg">
            <span className="text-[#FFF8DC] text-lg md:text-xl">運</span>
          </div>
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#8B0000] tracking-widest">
          おみくじ
        </h1>
        <p className="text-center text-[#5C4033]/70 mt-2 text-sm md:text-base">
          今日の運勢を占いましょう
        </p>
        
        {/* 区切り線 */}
        <div className="flex items-center justify-center gap-4 mt-6 px-8">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#B8860B] to-transparent" />
          <div className="w-2 h-2 rotate-45 bg-[#B8860B]" />
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#B8860B] to-transparent" />
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="relative z-10 px-4 py-8">
        <Omikuji />
      </div>

      {/* フッター装飾 */}
      <div className="fixed bottom-0 left-0 right-0 z-0">
        <div className="h-32 bg-gradient-to-t from-[#8B0000]/10 to-transparent" />
      </div>
    </main>
  )
}

export default App
