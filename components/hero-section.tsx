"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Search, ArrowRight, TrendingDown, Shield, Bell, Zap, BarChart3, Globe, Loader2, X, Star, ExternalLink, AlertTriangle, CheckCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { allProducts, getTotalProductCount, getBestDeals } from "@/lib/products"
import { ProductCard } from "@/components/product-card"

interface FetchedProductResult {
  id: string
  title: string
  brand: string
  image: string
  currentPrice: number
  originalPrice: number
  currency: string
  discount: number
  store: string
  storeUrl: string
  country: string
  rating: number
  reviews: number
  inStock: boolean
  source: string
  aiVerdict: {
    verdict: "BUY" | "WAIT" | "OK"
    confidence: number
    explanation: string
    reasons: string[]
  }
}

export function HeroSection() {
  const [url, setUrl] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [fetchedProduct, setFetchedProduct] = useState<FetchedProductResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const totalProducts = getTotalProductCount()
  const topDeals = getBestDeals(4) // Get top 4 deals for display

  const handleCheckPrice = async () => {
    if (!url.trim()) {
      setError("Please paste a product URL")
      return
    }

    // Validate URL format
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      setError("Please enter a valid URL starting with http:// or https://")
      return
    }

    setIsLoading(true)
    setError(null)
    setFetchedProduct(null)

    try {
      const response = await fetch("/api/products/fetch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch product")
      }

      setFetchedProduct(data.product)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze product")
    } finally {
      setIsLoading(false)
    }
  }

  const clearResult = () => {
    setFetchedProduct(null)
    setUrl("")
    setError(null)
  }

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case "BUY": return "bg-accent/20 text-accent border-accent/30"
      case "WAIT": return "bg-[#FACC15]/20 text-[#FACC15] border-[#FACC15]/30"
      case "OK": return "bg-primary/20 text-primary border-primary/30"
      default: return "bg-muted text-muted-foreground"
    }
  }

  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-32 lg:px-8">
      {/* Hero gradient background */}
      <div className="pointer-events-none absolute inset-0 hero-gradient opacity-80" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-[400px] w-[400px] rounded-full bg-chart-3/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Hero Content */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary animate-fade-in">
            <Zap className="h-3.5 w-3.5" />
            AI-Powered Price Intelligence
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-tight text-foreground text-balance md:text-6xl lg:text-7xl animate-slide-up">
            Know If You{"'"}re{" "}
            <span className="gradient-text">Paying Too Much.</span>
          </h1>

          <p className="mb-10 text-lg text-[#CBD5E1] text-pretty animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Track prices, get deal alerts, and make smart purchases.
            Our AI detects fake discounts and predicts price drops.
          </p>

          {/* Search Bar */}
          <div
            id="check-price"
            className="mx-auto mb-4 flex max-w-2xl items-center gap-2 rounded-xl border border-border bg-[#0F172A] p-2 glow-border animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="flex flex-1 items-center gap-2 px-3">
              <Search className="h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Paste product URL (e.g., Amazon, Daraz, eBay link)"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value)
                  setError(null)
                }}
                onKeyDown={(e) => e.key === "Enter" && handleCheckPrice()}
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              {url && (
                <button onClick={() => setUrl("")} className="text-muted-foreground hover:text-foreground">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <Button 
              onClick={handleCheckPrice}
              disabled={isLoading}
              className="cta-gradient text-primary-foreground font-semibold px-6 gap-2 border-0"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  Check Price
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mx-auto max-w-2xl mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              {error}
            </div>
          )}

          {/* Fetched Product Result */}
          {fetchedProduct && (
            <div className="mx-auto max-w-2xl mb-8 p-4 rounded-xl bg-card border border-border animate-fade-in">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Product Analysis</h3>
                <button onClick={clearResult} className="text-muted-foreground hover:text-foreground">
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <div className="flex gap-4">
                {/* Product Image */}
                <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-secondary">
                  <Image
                    src={fetchedProduct.image}
                    alt={fetchedProduct.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>

                {/* Product Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground mb-1">{fetchedProduct.brand} • {fetchedProduct.store}</p>
                  <h4 className="font-medium text-foreground line-clamp-2 mb-2">{fetchedProduct.title}</h4>
                  
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xl font-bold text-accent">${fetchedProduct.currentPrice}</span>
                    {fetchedProduct.discount > 0 && (
                      <>
                        <span className="text-sm text-muted-foreground line-through">${fetchedProduct.originalPrice}</span>
                        <Badge variant="outline" className="bg-accent/10 text-accent border-accent/30">
                          -{fetchedProduct.discount}%
                        </Badge>
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-[#FACC15] text-[#FACC15]" />
                      {fetchedProduct.rating} ({fetchedProduct.reviews.toLocaleString()} reviews)
                    </span>
                    <span className={fetchedProduct.inStock ? "text-accent" : "text-destructive"}>
                      {fetchedProduct.inStock ? "In Stock" : "Out of Stock"}
                    </span>
                  </div>
                </div>
              </div>

              {/* AI Verdict */}
              <div className={`mt-4 p-3 rounded-lg border ${getVerdictColor(fetchedProduct.aiVerdict.verdict)}`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {fetchedProduct.aiVerdict.verdict === "BUY" ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : fetchedProduct.aiVerdict.verdict === "WAIT" ? (
                      <Clock className="h-5 w-5" />
                    ) : (
                      <AlertTriangle className="h-5 w-5" />
                    )}
                    <span className="font-bold text-lg">{fetchedProduct.aiVerdict.verdict}</span>
                  </div>
                  <span className="text-sm opacity-80">{Math.round(fetchedProduct.aiVerdict.confidence * 100)}% confidence</span>
                </div>
                <p className="text-sm opacity-90">{fetchedProduct.aiVerdict.explanation}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {fetchedProduct.aiVerdict.reasons.map((reason, i) => (
                    <span key={i} className="text-xs px-2 py-1 rounded-full bg-background/50">
                      {reason}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <a
                href={fetchedProduct.storeUrl || url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              >
                View on {fetchedProduct.store}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}

          {!fetchedProduct && (
            <p className="mb-16 text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Globe className="mr-1.5 inline h-3.5 w-3.5" />
              Tracking <strong className="text-foreground">2.8M+</strong> products from{" "}
              <strong className="text-foreground">20+</strong> countries
            </p>
          )}
        </div>

        {/* Feature Pills */}
        <div className="mx-auto mb-16 flex max-w-3xl flex-wrap items-center justify-center gap-3 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          {[
            { icon: TrendingDown, label: "Price History" },
            { icon: Shield, label: "Fake Discount Detection" },
            { icon: Bell, label: "Price Alerts" },
            { icon: BarChart3, label: "AI Predictions" },
          ].map((feature) => (
            <div
              key={feature.label}
              className="flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-sm text-[#CBD5E1] transition-all hover:border-primary/30 hover:text-foreground"
            >
              <feature.icon className="h-4 w-4 text-primary" />
              {feature.label}
            </div>
          ))}
        </div>

        {/* Trending Deals */}
        <div className="animate-slide-up" style={{ animationDelay: "0.5s" }}>
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Top Deals Today</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                AI-verified price drops across stores
              </p>
            </div>
            <Link href="/deals">
              <Button variant="ghost" className="gap-2 text-primary hover:text-primary/80 hover:bg-primary/10">
                View All ({totalProducts.toLocaleString()}+)
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topDeals.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
