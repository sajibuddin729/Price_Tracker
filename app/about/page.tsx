"use client"

import { Radar, Target, Shield, Users, TrendingUp, Globe, Brain, Zap } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"

const stats = [
  { label: "Products Tracked", value: "2.8M+", icon: TrendingUp },
  { label: "Countries", value: "20+", icon: Globe },
  { label: "Users Helped", value: "500K+", icon: Users },
  { label: "Money Saved", value: "$50M+", icon: Zap },
]

const team = [
  { name: "Alex Chen", role: "CEO & Founder", bio: "Former Amazon engineer passionate about fair pricing" },
  { name: "Sarah Johnson", role: "CTO", bio: "AI/ML expert from Google DeepMind" },
  { name: "Michael Park", role: "Head of Product", bio: "10+ years in e-commerce analytics" },
  { name: "Emma Wilson", role: "VP of Engineering", bio: "Built scalable systems at Shopify" },
]

const values = [
  { title: "Transparency", desc: "We expose hidden pricing tactics so you can make informed decisions", icon: Shield },
  { title: "AI-First", desc: "Our models analyze millions of data points to give you the best insights", icon: Brain },
  { title: "User-Centric", desc: "Every feature we build is designed to save you time and money", icon: Target },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">About Us</Badge>
          <h1 className="text-4xl font-bold text-foreground md:text-5xl mb-4">
            Making Online Shopping <span className="gradient-text">Fair</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            PriceRadar was founded with a simple mission: to give consumers the power to 
            see through fake discounts and find genuine deals using AI technology.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <div key={i} className="glass-card rounded-xl p-6 text-center animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Our Story */}
        <div className="glass-card rounded-2xl p-8 mb-16 animate-slide-up">
          <h2 className="text-2xl font-bold text-foreground mb-4">Our Story</h2>
          <div className="prose prose-invert max-w-none">
            <p className="text-muted-foreground mb-4">
              In 2024, our founder Alex Chen was shopping for a laptop on Black Friday. The "65% off" 
              deal seemed amazing—until he discovered the original price had been inflated just days 
              before the sale. The real discount? Just 12%.
            </p>
            <p className="text-muted-foreground mb-4">
              This experience sparked an idea: what if there was a tool that could expose these tactics 
              and help consumers find real deals? That&apos;s how PriceRadar was born.
            </p>
            <p className="text-muted-foreground">
              Today, we track millions of products across 20+ countries, using advanced AI to analyze 
              pricing patterns, detect fake discounts, and predict when prices will drop. Our goal is 
              simple: ensure you never overpay again.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <div key={i} className="glass-card rounded-xl p-6 animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <value.icon className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">Leadership Team</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div key={i} className="glass-card rounded-xl p-6 text-center animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-20 h-20 rounded-full bg-primary/20 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">{member.name[0]}</span>
                </div>
                <h3 className="font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-primary mb-2">{member.role}</p>
                <p className="text-xs text-muted-foreground">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
