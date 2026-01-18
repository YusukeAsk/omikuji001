import { useState } from "react"
import { cn } from "@/lib/utils"

type FortuneType = "大吉" | "中吉" | "吉" | "小吉" | "末吉" | "凶"

interface FortuneAdvice {
  overall: string
  work: string
  health: string
  family: string
}

const fortunes: Record<FortuneType, FortuneAdvice> = {
  大吉: {
    overall: "全てにおいて最高の運勢です。積極的に行動しましょう。",
    work: "大きなチャンスが訪れます。自信を持って挑戦を。",
    health: "心身ともに充実。新しいことを始める好機です。",
    family: "家族との絆が深まる時。感謝の気持ちを伝えて。",
  },
  中吉: {
    overall: "良い運気が流れています。努力が報われる時です。",
    work: "着実に成果が出ます。コツコツと続けましょう。",
    health: "バランスの良い生活を心がけて吉。",
    family: "穏やかな時間を過ごせます。会話を大切に。",
  },
  吉: {
    overall: "安定した運勢です。日々の積み重ねが実を結びます。",
    work: "堅実な姿勢が評価されます。焦らずに。",
    health: "規則正しい生活がカギ。睡眠を十分に。",
    family: "小さな気遣いが幸せを運びます。",
  },
  小吉: {
    overall: "小さな幸せを見つけられる時。感謝の心を忘れずに。",
    work: "地道な努力が実を結ぶ兆し。諦めないで。",
    health: "無理は禁物。休息も大切な時間です。",
    family: "些細なことでも共有することで絆が深まります。",
  },
  末吉: {
    overall: "今は準備の時。じっくりと力を蓄えましょう。",
    work: "焦らず基礎固めを。チャンスは必ず来ます。",
    health: "予防を心がけて。体のメンテナンスを。",
    family: "相手の立場に立って考えることが大切です。",
  },
  凶: {
    overall: "慎重に過ごすべき時。無理な挑戦は避けて。",
    work: "石橋を叩いて渡る姿勢で。確認を怠らずに。",
    health: "体調管理に特に注意を。早めの対処を心がけて。",
    family: "言葉選びを慎重に。誤解を招かないよう気をつけて。",
  },
}

const fortuneColors: Record<FortuneType, { bg: string; text: string; border: string }> = {
  大吉: { bg: "bg-[#B8860B]", text: "text-[#B8860B]", border: "border-[#B8860B]" },
  中吉: { bg: "bg-[#DAA520]", text: "text-[#DAA520]", border: "border-[#DAA520]" },
  吉: { bg: "bg-[#CD5C5C]", text: "text-[#CD5C5C]", border: "border-[#CD5C5C]" },
  小吉: { bg: "bg-[#E8A87C]", text: "text-[#E8A87C]", border: "border-[#E8A87C]" },
  末吉: { bg: "bg-[#85929E]", text: "text-[#85929E]", border: "border-[#85929E]" },
  凶: { bg: "bg-[#4A4A4A]", text: "text-[#4A4A4A]", border: "border-[#4A4A4A]" },
}

export function Omikuji() {
  const [result, setResult] = useState<FortuneType | null>(null)
  const [isShaking, setIsShaking] = useState(false)
  const [showResult, setShowResult] = useState(false)

  const drawFortune = () => {
    if (isShaking) return
    
    setShowResult(false)
    setIsShaking(true)
    
    setTimeout(() => {
      const fortuneTypes: FortuneType[] = ["大吉", "中吉", "吉", "小吉", "末吉", "凶"]
      const randomIndex = Math.floor(Math.random() * fortuneTypes.length)
      setResult(fortuneTypes[randomIndex])
      setIsShaking(false)
      setShowResult(true)
    }, 1500)
  }

  const resetFortune = () => {
    setResult(null)
    setShowResult(false)
  }

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-md mx-auto">
      {/* おみくじ箱 */}
      <div className="relative">
        <div
          className={cn(
            "w-48 h-64 md:w-56 md:h-72 relative transition-transform duration-100",
            isShaking && "animate-shake"
          )}
        >
          {/* 箱本体 */}
          <div className="absolute inset-0 bg-[#8B0000] rounded-lg shadow-2xl border-4 border-[#B8860B]">
            {/* 装飾模様 */}
            <div className="absolute top-4 left-4 right-4 h-1 bg-[#B8860B] rounded-full" />
            <div className="absolute top-8 left-4 right-4 h-0.5 bg-[#B8860B]/60 rounded-full" />
            
            {/* 中央の飾り */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-24 md:h-24">
              <div className="w-full h-full rounded-full bg-[#B8860B] flex items-center justify-center shadow-inner border-2 border-[#FFD700]">
                <span className="text-2xl md:text-3xl font-bold text-[#8B0000]">福</span>
              </div>
            </div>
            
            {/* 下部の装飾 */}
            <div className="absolute bottom-8 left-4 right-4 h-0.5 bg-[#B8860B]/60 rounded-full" />
            <div className="absolute bottom-4 left-4 right-4 h-1 bg-[#B8860B] rounded-full" />
          </div>
          
          {/* 棒が出る穴 */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#2C1810] border-2 border-[#B8860B] shadow-inner" />
        </div>
        
        {/* 振っている時の棒のアニメーション */}
        {isShaking && (
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-2 h-16 bg-[#DEB887] rounded-t-full animate-stick-bounce" />
        )}
      </div>

      {/* ボタン */}
      <button
        onClick={showResult ? resetFortune : drawFortune}
        disabled={isShaking}
        className={cn(
          "px-8 py-4 text-lg md:text-xl font-semibold rounded-lg transition-all duration-300 shadow-lg",
          "border-2 border-[#B8860B]",
          isShaking
            ? "bg-[#D4AF37]/50 text-[#5C4033]/50 cursor-not-allowed"
            : "bg-[#B8860B] text-[#FFF8DC] hover:bg-[#DAA520] hover:shadow-xl active:scale-95"
        )}
      >
        {isShaking ? "ガラガラ..." : showResult ? "もう一度引く" : "おみくじを引く"}
      </button>

      {/* 結果表示 */}
      {showResult && result && (
        <div
          className={cn(
            "w-full animate-fade-in-up bg-[#FFF8DC] rounded-xl shadow-2xl overflow-hidden",
            "border-4",
            fortuneColors[result].border
          )}
        >
          {/* 結果ヘッダー */}
          <div className={cn("py-6 text-center", fortuneColors[result].bg)}>
            <p className="text-[#FFF8DC]/80 text-sm mb-1">今日の運勢</p>
            <h2 className="text-5xl md:text-6xl font-bold text-[#FFF8DC] tracking-wider">
              {result}
            </h2>
          </div>

          {/* アドバイス */}
          <div className="p-6 space-y-4">
            <AdviceItem
              icon="✨"
              label="総合運"
              advice={fortunes[result].overall}
              color={fortuneColors[result].text}
            />
            <AdviceItem
              icon="💼"
              label="仕事運"
              advice={fortunes[result].work}
              color={fortuneColors[result].text}
            />
            <AdviceItem
              icon="🍀"
              label="健康運"
              advice={fortunes[result].health}
              color={fortuneColors[result].text}
            />
            <AdviceItem
              icon="🏠"
              label="家庭運"
              advice={fortunes[result].family}
              color={fortuneColors[result].text}
            />
          </div>
        </div>
      )}
    </div>
  )
}

interface AdviceItemProps {
  icon: string
  label: string
  advice: string
  color: string
}

function AdviceItem({ icon, label, advice, color }: AdviceItemProps) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-xl flex-shrink-0" role="img" aria-label={label}>
        {icon}
      </span>
      <div>
        <p className={cn("font-semibold text-sm", color)}>{label}</p>
        <p className="text-[#5C4033] text-sm leading-relaxed mt-1">{advice}</p>
      </div>
    </div>
  )
}
