"use client"

import { useState } from "react"
import { X, Bell, Mail, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { Product } from "@/lib/products"

interface PriceAlertModalProps {
  product: Product
  isOpen: boolean
  onClose: () => void
}

export function PriceAlertModal({ product, isOpen, onClose }: PriceAlertModalProps) {
  const [email, setEmail] = useState("")
  const [targetPrice, setTargetPrice] = useState(
    Math.round(product.currentPrice * 0.9).toString()
  )
  const [submitted, setSubmitted] = useState(false)

  if (!isOpen) return null

  const handleSubmit = () => {
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      onClose()
    }, 2000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
        role="presentation"
      />

      <div className="relative w-full max-w-md glass-card rounded-2xl p-6 glow-border animate-slide-up">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1 text-muted-foreground transition-colors hover:text-foreground hover:bg-secondary"
          aria-label="Close alert modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
            <Bell className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-xl font-bold text-foreground">Price Drop Alert!</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Get notified when the price drops for
          </p>
          <p className="mt-1 text-sm font-medium text-foreground">{product.title}</p>
        </div>

        {submitted ? (
          <div className="py-8 text-center animate-fade-in">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">
              <Bell className="h-8 w-8 text-accent" />
            </div>
            <p className="text-lg font-semibold text-foreground">Alert Set!</p>
            <p className="mt-1 text-sm text-muted-foreground">
              We{"'"}ll email you when the price drops.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="alert-email">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="alert-email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-[#0F172A] border-border pl-10 text-foreground placeholder:text-muted-foreground focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="alert-target-price">
                Set target price goal
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="alert-target-price"
                  type="number"
                  placeholder="Enter target price"
                  value={targetPrice}
                  onChange={(e) => setTargetPrice(e.target.value)}
                  className="bg-[#0F172A] border-border pl-10 text-foreground placeholder:text-muted-foreground focus:border-primary"
                />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Current price: ${product.currentPrice}
              </p>
            </div>

            <div className="mt-2 flex gap-3">
              <Button
                variant="outline"
                className="flex-1 border-border bg-secondary text-foreground hover:bg-secondary/80"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button
                className="flex-1 cta-gradient text-primary-foreground font-semibold border-0"
                onClick={handleSubmit}
              >
                See the Deal
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
