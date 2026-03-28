"use client"

import { Bell, TrendingDown, Zap, Mail, Smartphone, CheckCircle, ArrowRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const features = [
  { icon: TrendingDown, title: "Price Drop Alerts", desc: "Get notified instantly when prices fall below your target" },
  { icon: Bell, title: "Stock Alerts", desc: "Know immediately when out-of-stock items become available" },
  { icon: Zap, title: "Flash Deal Alerts", desc: "Never miss limited-time deals and lightning sales" },
  { icon: Mail, title: "Daily Digest", desc: "Receive a summary of all price changes for your tracked items" },
]

const steps = [
  { step: "1", title: "Find a Product", desc: "Search or paste any product URL from Amazon, Daraz, eBay, or other stores" },
  { step: "2", title: "Set Your Target", desc: "Choose your desired price or get AI-recommended alert price based on history" },
  { step: "3", title: "Get Notified", desc: "Receive instant alerts via email, browser push, or mobile notification" },
]

export default function DealAlertsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">Deal Alerts</Badge>
          <h1 className="text-4xl font-bold text-foreground md:text-5xl mb-4">
            Never Miss a <span className="gradient-text">Deal</span> Again
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Set smart price alerts and get notified the moment your favorite products hit your target price.
          </p>
          <Button className="cta-gradient text-primary-foreground font-semibold px-8 py-6 text-lg border-0 gap-2">
            Set Your First Alert <ArrowRight className="h-5 w-5" />
          </Button>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {features.map((feature, i) => (
            <div key={i} className="glass-card rounded-xl p-6 text-center animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <feature.icon className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="text-center animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">{step.step}</span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Smart Alerts */}
        <div className="glass-card rounded-2xl p-8 mb-16 animate-slide-up">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <Badge className="mb-4 bg-accent/20 text-accent border-accent/30">AI-Powered</Badge>
              <h2 className="text-2xl font-bold text-foreground mb-4">Smart Alert Recommendations</h2>
              <p className="text-muted-foreground mb-6">
                Not sure what price to set? Our AI analyzes historical pricing data and predicts optimal 
                alert prices with high probability of hitting your target.
              </p>
              <ul className="space-y-3">
                {["AI-suggested target prices", "Probability of price drop", "Best time to buy predictions", "Historical low alerts"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                    <CheckCircle className="h-4 w-4 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card rounded-xl p-6 bg-[#0F172A]">
              <div className="mb-4">
                <p className="text-xs text-muted-foreground mb-1">Product</p>
                <p className="font-medium text-foreground">Sony WH-1000XM5 Headphones</p>
              </div>
              <div className="mb-4">
                <p className="text-xs text-muted-foreground mb-1">Current Price</p>
                <p className="text-2xl font-bold text-foreground">$348</p>
              </div>
              <div className="mb-4">
                <p className="text-xs text-muted-foreground mb-1">AI Recommended Alert</p>
                <p className="text-xl font-bold text-primary">$299</p>
                <p className="text-xs text-muted-foreground">78% chance of hitting in next 30 days</p>
              </div>
              <Button className="w-full cta-gradient text-primary-foreground font-semibold border-0">
                Set This Alert
              </Button>
            </div>
          </div>
        </div>

        {/* Notification Options */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-8">Get Notified Your Way</h2>
          <div className="flex justify-center gap-8 flex-wrap">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="h-5 w-5 text-primary" />
              <span>Email</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Bell className="h-5 w-5 text-primary" />
              <span>Browser Push</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Smartphone className="h-5 w-5 text-primary" />
              <span>Mobile App</span>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
