"use client"

import { Brain, Shield, TrendingDown, AlertTriangle, CheckCircle, XCircle, Clock, ArrowRight, Sparkles } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const verdictTypes = [
  { 
    verdict: "BUY", 
    color: "text-accent bg-accent/20 border-accent/30", 
    icon: CheckCircle,
    title: "Buy Now",
    desc: "Great deal! Price is at or near historical low. High discount with good ratings."
  },
  { 
    verdict: "WAIT", 
    color: "text-[#FACC15] bg-[#FACC15]/20 border-[#FACC15]/30", 
    icon: Clock,
    title: "Wait",
    desc: "Not the best time. Price is likely to drop soon based on patterns."
  },
  { 
    verdict: "OK", 
    color: "text-primary bg-primary/20 border-primary/30", 
    icon: AlertTriangle,
    title: "Fair Price",
    desc: "Decent deal. Not exceptional, but acceptable if you need it now."
  },
]

const factors = [
  { icon: TrendingDown, title: "Price History Analysis", desc: "We compare current price against 30, 90, and 365-day averages" },
  { icon: Shield, title: "Fake Discount Detection", desc: "Our AI identifies artificially inflated original prices" },
  { icon: Sparkles, title: "Deal Quality Score", desc: "Combining discount %, ratings, and reviews into one metric" },
  { icon: Brain, title: "Predictive Modeling", desc: "ML models predict likelihood of future price drops" },
]

export default function AIVerdictsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">AI Verdicts</Badge>
          <h1 className="text-4xl font-bold text-foreground md:text-5xl mb-4">
            Let AI Decide If It&apos;s a <span className="gradient-text">Real Deal</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Our AI analyzes pricing history, detects fake discounts, and tells you exactly 
            whether you should buy now or wait for a better price.
          </p>
          <div className="flex justify-center gap-3">
            {verdictTypes.map((v, i) => (
              <Badge key={i} className={`${v.color} border px-4 py-1.5`}>
                {v.verdict}
              </Badge>
            ))}
          </div>
        </div>

        {/* Verdict Types */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {verdictTypes.map((verdict, i) => (
            <div key={i} className="glass-card rounded-xl p-6 text-center animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className={`w-16 h-16 rounded-full ${verdict.color} flex items-center justify-center mx-auto mb-4`}>
                <verdict.icon className="h-8 w-8" />
              </div>
              <Badge className={`${verdict.color} border mb-3`}>{verdict.verdict}</Badge>
              <h3 className="font-semibold text-foreground mb-2">{verdict.title}</h3>
              <p className="text-sm text-muted-foreground">{verdict.desc}</p>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="glass-card rounded-2xl p-8 mb-16 animate-slide-up">
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">How Our AI Makes Decisions</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {factors.map((factor, i) => (
              <div key={i} className="text-center">
                <factor.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">{factor.title}</h3>
                <p className="text-sm text-muted-foreground">{factor.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Fake Discount Detection */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="glass-card rounded-2xl p-8 animate-slide-up">
            <Badge className="mb-4 bg-destructive/20 text-destructive border-destructive/30">Fake Discount Detected</Badge>
            <h3 className="text-xl font-bold text-foreground mb-4">How We Spot Fake Discounts</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-muted-foreground">
                <XCircle className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5" />
                <span>Original price inflated just before sale (seen in 23% of &quot;deals&quot;)</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <XCircle className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5" />
                <span>Product has been &quot;on sale&quot; for months continuously</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <XCircle className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5" />
                <span>Claimed discount doesn&apos;t match historical pricing</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <XCircle className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5" />
                <span>Suspicious pricing patterns around sales events</span>
              </li>
            </ul>
          </div>
          <div className="glass-card rounded-2xl p-8 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <Badge className="mb-4 bg-accent/20 text-accent border-accent/30">Genuine Deal</Badge>
            <h3 className="text-xl font-bold text-foreground mb-4">Signs of a Real Deal</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                <span>Price significantly below 30-day and 90-day average</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                <span>Original price has been stable for weeks/months</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                <span>Discount aligns with known sale events</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                <span>Multiple retailers showing similar discounts</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Accuracy Stats */}
        <div className="text-center glass-card rounded-2xl p-8 animate-slide-up">
          <h2 className="text-2xl font-bold text-foreground mb-4">Industry-Leading Accuracy</h2>
          <div className="flex justify-center gap-12 flex-wrap">
            <div>
              <p className="text-4xl font-bold text-primary">94.2%</p>
              <p className="text-sm text-muted-foreground">Verdict Accuracy</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-accent">88.3%</p>
              <p className="text-sm text-muted-foreground">Fake Discount Detection</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-[#FACC15]">92.5%</p>
              <p className="text-sm text-muted-foreground">Price Drop Prediction</p>
            </div>
          </div>
          <Button className="mt-8 cta-gradient text-primary-foreground font-semibold border-0 gap-2">
            Try It Now <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Footer />
    </main>
  )
}
