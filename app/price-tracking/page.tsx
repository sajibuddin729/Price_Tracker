"use client"

import { TrendingDown, BarChart3, Clock, Globe, Store, ArrowRight, CheckCircle } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const stats = [
  { value: "2.8M+", label: "Products Tracked" },
  { value: "20+", label: "Countries" },
  { value: "50+", label: "Retailers" },
  { value: "Real-time", label: "Updates" },
]

const features = [
  { icon: BarChart3, title: "Historical Charts", desc: "View price history up to 2 years back with interactive charts" },
  { icon: Clock, title: "Real-time Tracking", desc: "Prices updated every hour from major retailers worldwide" },
  { icon: Globe, title: "Global Coverage", desc: "Track prices across Amazon, eBay, AliExpress, Daraz, and more" },
  { icon: Store, title: "Multi-store Compare", desc: "Compare the same product across different stores instantly" },
]

const retailers = ["Amazon", "eBay", "AliExpress", "Daraz", "Best Buy", "Walmart", "Target", "Flipkart"]

export default function PriceTrackingPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">Price Tracking</Badge>
          <h1 className="text-4xl font-bold text-foreground md:text-5xl mb-4">
            Track Prices Like a <span className="gradient-text">Pro</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Monitor millions of products across global retailers. See historical prices, 
            predict drops, and buy at the perfect moment.
          </p>
          <Button className="cta-gradient text-primary-foreground font-semibold px-8 py-6 text-lg border-0 gap-2">
            Start Tracking <ArrowRight className="h-5 w-5" />
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <div key={i} className="glass-card rounded-xl p-6 text-center animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {features.map((feature, i) => (
            <div key={i} className="glass-card rounded-xl p-6 animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <feature.icon className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Demo */}
        <div className="glass-card rounded-2xl p-8 mb-16 animate-slide-up">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">See the Full Picture</h2>
              <p className="text-muted-foreground mb-6">
                Our price history charts show you exactly how prices have changed over time. 
                Identify patterns, spot fake discounts, and know when you&apos;re getting a real deal.
              </p>
              <ul className="space-y-3">
                {[
                  "Up to 2 years of price history",
                  "Multiple time range views (7D, 30D, 90D, 1Y)",
                  "Lowest and highest price markers",
                  "Price trend indicators",
                  "Export data to CSV"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                    <CheckCircle className="h-4 w-4 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card rounded-xl p-6 bg-[#0F172A]">
              <div className="h-48 flex items-center justify-center border border-border/50 rounded-lg mb-4">
                <TrendingDown className="h-16 w-16 text-primary/30" />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mb-2">
                <span>30 Days Ago</span>
                <span>Today</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Price Range</span>
                <span className="font-medium text-foreground">$299 - $449</span>
              </div>
            </div>
          </div>
        </div>

        {/* Supported Retailers */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-8">Supported Retailers</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {retailers.map((retailer, i) => (
              <div key={i} className="glass-card rounded-lg px-6 py-3 animate-slide-up" style={{ animationDelay: `${i * 0.05}s` }}>
                <span className="text-foreground font-medium">{retailer}</span>
              </div>
            ))}
          </div>
          <p className="text-muted-foreground mt-6">...and many more</p>
        </div>
      </div>

      <Footer />
    </main>
  )
}
