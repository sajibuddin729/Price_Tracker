"use client"

import { Brain, TrendingUp, ShieldCheck, Database, Activity, Cpu } from "lucide-react"

const stats = [
  { icon: Brain, label: "AI Models Active", value: "5", color: "text-primary" },
  { icon: Database, label: "Data Points", value: "12.5M+", color: "text-accent" },
  { icon: TrendingUp, label: "Prediction Accuracy", value: "94.2%", color: "text-chart-3" },
  { icon: ShieldCheck, label: "Fake Discounts Caught", value: "45K+", color: "text-[#FACC15]" },
  { icon: Activity, label: "Prices Tracked/Day", value: "2.1M", color: "text-destructive" },
  { icon: Cpu, label: "Training Cycles", value: "850+", color: "text-primary" },
]

export function StatsSection() {
  return (
    <section className="border-t border-border bg-card/20 px-4 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground text-balance">
            Powered by <span className="gradient-text">Intelligent AI</span>
          </h2>
          <p className="text-muted-foreground text-pretty">
            Our AI models continuously learn from millions of data points to give you the best deal insights.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="glass-card rounded-xl p-6 transition-all duration-300 hover:border-primary/30 animate-slide-up"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-secondary p-2.5">
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </div>
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
