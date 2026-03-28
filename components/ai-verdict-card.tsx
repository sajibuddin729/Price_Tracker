"use client"

import { useState } from "react"
import { ShieldCheck, ShieldAlert, TrendingDown, TrendingUp, Brain, Loader2, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { AIVerdict, Product } from "@/lib/products"

interface AIVerdictCardProps {
  verdict: AIVerdict
  isFakeDiscount: boolean
  fakeDiscountReason?: string
  dropProbability: number
  product: Product
}

export function AIVerdictCard({
  verdict,
  isFakeDiscount,
  fakeDiscountReason,
  dropProbability,
  product,
}: AIVerdictCardProps) {
  const [liveVerdict, setLiveVerdict] = useState<AIVerdict | null>(null)
  const [liveFake, setLiveFake] = useState<boolean | null>(null)
  const [liveFakeReason, setLiveFakeReason] = useState<string | null>(null)
  const [liveDrop, setLiveDrop] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const [aiError, setAiError] = useState<string | null>(null)

  const activeVerdict = liveVerdict || verdict
  const activeFake = liveFake !== null ? liveFake : isFakeDiscount
  const activeFakeReason = liveFakeReason || fakeDiscountReason
  const activeDrop = liveDrop !== null ? liveDrop : dropProbability

  const runAIAnalysis = async () => {
    setLoading(true)
    setAiError(null)
    try {
      const res = await fetch("/api/ai/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productTitle: product.title,
          currentPrice: product.currentPrice,
          originalPrice: product.originalPrice,
          priceHistory: product.priceHistory.slice(-30),
          store: product.store,
        }),
      })

      if (!res.ok) throw new Error("AI analysis failed")

      const text = await res.text()
      try {
        const data = JSON.parse(text)
        setLiveVerdict({
          verdict: data.verdict,
          confidence: data.confidence,
          explanation: data.explanation,
          reasons: data.reasons,
        })
        setLiveFake(data.isFakeDiscount)
        setLiveFakeReason(data.fakeDiscountReason)
        setLiveDrop(data.dropProbability)
      } catch {
        // If streaming didn't return clean JSON, use the mock data
        setAiError("AI returned partial data. Showing cached analysis.")
      }
    } catch {
      setAiError("Could not connect to AI. Showing cached analysis.")
    }
    setLoading(false)
  }

  const verdictConfig = {
    BUY: {
      color: "border-accent/50 bg-accent/10",
      textColor: "text-accent",
      icon: TrendingDown,
      label: "Buy Now",
      description: "AI recommends buying at this price",
    },
    WAIT: {
      color: "border-[#FACC15]/50 bg-[#FACC15]/10",
      textColor: "text-[#FACC15]",
      icon: TrendingUp,
      label: "Wait",
      description: "AI suggests waiting for a better price",
    },
    OK: {
      color: "border-primary/50 bg-primary/10",
      textColor: "text-primary",
      icon: ShieldCheck,
      label: "Fair Price",
      description: "Price is average - not great, not bad",
    },
  }

  const config = verdictConfig[activeVerdict.verdict]

  return (
    <div className="flex flex-col gap-4">
      {/* AI Analysis Button */}
      <Button
        onClick={runAIAnalysis}
        disabled={loading}
        className="w-full cta-gradient text-primary-foreground font-semibold gap-2 border-0"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Analyzing with AI...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            {liveVerdict ? "Re-analyze with AI" : "Get Live AI Analysis"}
          </>
        )}
      </Button>

      {aiError && (
        <p className="text-xs text-muted-foreground text-center">{aiError}</p>
      )}

      {/* Main Verdict */}
      <div className={`rounded-xl border p-5 ${config.color}`}>
        <div className="mb-3 flex items-center gap-3">
          <div className="rounded-lg bg-secondary p-2">
            <config.icon className={`h-5 w-5 ${config.textColor}`} />
          </div>
          <div>
            <p className={`text-lg font-bold ${config.textColor}`}>{config.label}</p>
            <p className="text-xs text-muted-foreground">{config.description}</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-sm font-medium text-foreground">
              {Math.round(activeVerdict.confidence * 100)}%
            </p>
            <p className="text-xs text-muted-foreground">confidence</p>
          </div>
        </div>

        <p className="mb-3 text-sm text-[#CBD5E1] leading-relaxed">
          {activeVerdict.explanation}
        </p>

        <div className="flex flex-col gap-1.5">
          {activeVerdict.reasons.map((reason, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
              <Brain className={`mt-0.5 h-3 w-3 shrink-0 ${config.textColor}`} />
              {reason}
            </div>
          ))}
        </div>

        {liveVerdict && (
          <div className="mt-3 flex items-center gap-1.5 text-xs text-primary">
            <Sparkles className="h-3 w-3" />
            Live AI analysis
          </div>
        )}
      </div>

      {/* Fake Discount Warning */}
      {activeFake && (
        <div className="rounded-xl border border-[#FACC15]/50 bg-[#FACC15]/10 p-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-[#FACC15]" />
            <p className="font-semibold text-[#FACC15]">Likely Fake Discount</p>
          </div>
          {activeFakeReason && (
            <p className="mt-2 text-sm text-muted-foreground">{activeFakeReason}</p>
          )}
        </div>
      )}

      {/* Price Drop Probability */}
      <div className="glass-card rounded-xl p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Price drop probability (7 days)</span>
          <span className="text-sm font-bold text-foreground">
            {Math.round(activeDrop * 100)}%
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full transition-all duration-1000"
            style={{
              width: `${activeDrop * 100}%`,
              background:
                activeDrop > 0.5
                  ? "linear-gradient(90deg, #16A34A, #22C55E)"
                  : "linear-gradient(90deg, #2563EB, #22D3EE)",
            }}
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {activeDrop > 0.5
            ? "High chance of price drop. Consider waiting."
            : "Low chance of further drop. Good time to buy."}
        </p>
      </div>
    </div>
  )
}
