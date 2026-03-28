"use client"

import Link from "next/link"
import Image from "next/image"
import { TrendingDown, ExternalLink, AlertTriangle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/products"

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const verdictColor =
    product.aiVerdict.verdict === "BUY"
      ? "bg-accent/20 text-accent border-accent/30"
      : product.aiVerdict.verdict === "WAIT"
        ? "bg-[#FACC15]/20 text-[#FACC15] border-[#FACC15]/30"
        : "bg-primary/20 text-primary border-primary/30"

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group glass-card rounded-xl overflow-hidden transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 animate-slide-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Discount Badge */}
      <div className="relative aspect-square bg-[#0F172A]/50 p-4">
        {product.discount > 0 && (
          <div className="absolute left-3 top-3 z-10 rounded-md bg-destructive px-2 py-0.5 text-xs font-bold text-destructive-foreground">
            -{product.discount}%
          </div>
        )}
        {product.isFakeDiscount && (
          <div className="absolute right-3 top-3 z-10" title="Likely Fake Discount">
            <AlertTriangle className="h-5 w-5 text-[#FACC15]" />
          </div>
        )}
        <Image
          src={product.image}
          alt={product.title}
          width={400}
          height={400}
          className="h-full w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="p-4">
        <p className="mb-1 text-xs text-muted-foreground">{product.brand}</p>
        <h3 className="mb-2 line-clamp-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
          {product.title}
        </h3>

        <div className="mb-3 flex items-baseline gap-2">
          <span className="text-lg font-bold text-foreground">
            ${product.currentPrice}
          </span>
          {product.originalPrice > product.currentPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <Badge
            variant="outline"
            className={`text-xs font-medium ${verdictColor}`}
          >
            {product.aiVerdict.verdict === "BUY" && "Buy Now"}
            {product.aiVerdict.verdict === "WAIT" && "Wait"}
            {product.aiVerdict.verdict === "OK" && "Fair Price"}
          </Badge>

          <div className="flex items-center gap-1 text-xs text-accent">
            <TrendingDown className="h-3 w-3" />
            <span>{product.dropProbability > 0.5 ? "Likely drops" : "Stable"}</span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-border/50 pt-3">
          <span className="text-xs text-muted-foreground">
            {product.store}
          </span>
          <span className="flex items-center gap-1 text-xs text-primary opacity-0 transition-opacity group-hover:opacity-100">
            See Deal <ExternalLink className="h-3 w-3" />
          </span>
        </div>
      </div>
    </Link>
  )
}
