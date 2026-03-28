"use client"

import { useState } from "react"
import Image from "next/image"
import { useParams } from "next/navigation"
import {
  ArrowLeft,
  Bell,
  Share2,
  Star,
  ExternalLink,
  Clock,
  Store,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PriceChart } from "@/components/price-chart"
import { AIVerdictCard } from "@/components/ai-verdict-card"
import { PriceAlertModal } from "@/components/price-alert-modal"
import { allProducts } from "@/lib/products"

export default function ProductPage() {
  const params = useParams()
  const [chartRange, setChartRange] = useState("30d")
  const [alertOpen, setAlertOpen] = useState(false)

  const product = allProducts.find((p) => p.slug === params.slug) || allProducts[0]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground animate-fade-in">
          <Link href="/" className="flex items-center gap-1 transition-colors hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span className="text-foreground">{product.title}</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Left Column - Image + Info */}
          <div className="lg:col-span-3">
            {/* Product Header */}
            <div className="mb-6 glass-card rounded-2xl overflow-hidden animate-slide-up">
              <div className="relative aspect-video bg-[#0F172A]/50 p-8">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-contain p-8"
                />
                {product.isFakeDiscount && (
                  <Badge className="absolute right-4 top-4 bg-[#FACC15]/20 text-[#FACC15] border border-[#FACC15]/30">
                    Likely Fake Discount
                  </Badge>
                )}
              </div>

              <div className="p-6">
                <div className="mb-1 flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{product.brand}</span>
                  <span>|</span>
                  <span>{product.category}</span>
                  <span>|</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-[#FACC15] text-[#FACC15]" />
                    <span>{product.rating}</span>
                    <span className="text-muted-foreground">({product.reviews.toLocaleString()})</span>
                  </div>
                </div>

                <h1 className="mb-4 text-2xl font-bold text-foreground md:text-3xl text-balance">
                  {product.title}
                </h1>

                <div className="mb-4 flex flex-wrap items-end gap-3">
                  <span className="text-4xl font-bold text-foreground">
                    ${product.currentPrice}
                  </span>
                  {product.originalPrice > product.currentPrice && (
                    <>
                      <span className="mb-1 text-xl text-muted-foreground line-through">
                        ${product.originalPrice}
                      </span>
                      <Badge className="mb-1 bg-destructive/20 text-destructive border-destructive/30">
                        -{product.discount}% OFF
                      </Badge>
                    </>
                  )}
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button
                    className="cta-gradient text-primary-foreground font-semibold gap-2 border-0"
                    onClick={() => setAlertOpen(true)}
                  >
                    <Bell className="h-4 w-4" />
                    Set Price Alert
                  </Button>
                  <Button
                    variant="outline"
                    className="border-border bg-secondary text-foreground hover:bg-secondary/80 gap-2"
                  >
                    <ExternalLink className="h-4 w-4" />
                    See Deal
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-border bg-secondary text-foreground hover:bg-secondary/80"
                  >
                    <Share2 className="h-4 w-4" />
                    <span className="sr-only">Share product</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Price History Chart */}
            <div className="glass-card rounded-2xl p-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-bold text-foreground">Price History</h2>
                  <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    Last updated {product.lastChecked}
                  </p>
                </div>
                <Tabs value={chartRange} onValueChange={setChartRange}>
                  <TabsList className="bg-secondary">
                    <TabsTrigger value="7d" className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">7D</TabsTrigger>
                    <TabsTrigger value="30d" className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">30D</TabsTrigger>
                    <TabsTrigger value="90d" className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">90D</TabsTrigger>
                    <TabsTrigger value="1y" className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">1Y</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              <PriceChart
                data={product.priceHistory}
                currentPrice={product.currentPrice}
                range={chartRange}
              />
            </div>

            {/* Price Comparison */}
            <div className="mt-6 glass-card rounded-2xl p-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <h2 className="mb-4 text-lg font-bold text-foreground">Price Comparison</h2>
              <div className="flex flex-col gap-3">
                {product.sources.map((source, i) => (
                  <div
                    key={source.store}
                    className={`flex items-center justify-between rounded-xl p-4 transition-colors ${
                      i === 0
                        ? "border border-primary/30 bg-primary/5"
                        : "bg-secondary/30"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-xs font-bold text-foreground">
                        <Store className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{source.store}</p>
                        <p className="text-xs text-muted-foreground">{source.storeFlag}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-lg font-bold ${i === 0 ? "text-primary" : "text-foreground"}`}>
                        ${source.price}
                      </span>
                      {i === 0 && (
                        <Badge className="bg-accent/20 text-accent border-accent/30">Best</Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - AI Verdict */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 animate-slide-up" style={{ animationDelay: "0.15s" }}>
              <h2 className="mb-4 text-lg font-bold text-foreground">AI Analysis</h2>
              <AIVerdictCard
                verdict={product.aiVerdict}
                isFakeDiscount={product.isFakeDiscount}
                fakeDiscountReason={product.fakeDiscountReason}
                dropProbability={product.dropProbability}
                product={product}
              />

              {/* Similar Products */}
              <div className="mt-6 glass-card rounded-xl p-5">
                <h3 className="mb-3 text-sm font-bold text-foreground">Similar Products</h3>
                <div className="flex flex-col gap-3">
                  {allProducts
                    .filter((p) => p.id !== product.id && p.category === product.category)
                    .slice(0, 3)
                    .map((p) => (
                      <Link
                        key={p.id}
                        href={`/product/${p.slug}`}
                        className="flex items-center gap-3 rounded-lg bg-secondary/30 p-3 transition-colors hover:bg-secondary/50"
                      >
                        <Image
                          src={p.image}
                          alt={p.title}
                          width={48}
                          height={48}
                          className="rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-foreground">{p.title}</p>
                          <p className="text-sm font-bold text-primary">${p.currentPrice}</p>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      <PriceAlertModal
        product={product}
        isOpen={alertOpen}
        onClose={() => setAlertOpen(false)}
      />
    </main>
  )
}
