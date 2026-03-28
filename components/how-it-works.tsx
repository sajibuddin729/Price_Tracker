"use client"

import { Search, BarChart3, Bell, ShieldCheck, ArrowRight } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Paste Product Link",
    description: "Drop any product URL from Amazon, Best Buy, or 20+ supported stores.",
    bgColor: "bg-primary/20",
    iconColor: "text-primary",
  },
  {
    icon: BarChart3,
    title: "Get AI Analysis",
    description: "Instant price history, fake discount detection, and buy/wait verdict.",
    bgColor: "bg-chart-3/20",
    iconColor: "text-chart-3",
  },
  {
    icon: Bell,
    title: "Set Price Alerts",
    description: "Get notified via email when your target price is reached. No login needed.",
    bgColor: "bg-accent/20",
    iconColor: "text-accent",
  },
  {
    icon: ShieldCheck,
    title: "Save Smart",
    description: "Make informed decisions backed by AI analysis and real price data.",
    bgColor: "bg-[#FACC15]/20",
    iconColor: "text-[#FACC15]",
  },
]

export function HowItWorks() {
  return (
    <section className="px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl text-balance">
            How It Works
          </h2>
          <p className="text-muted-foreground text-pretty">
            Start saving in under 30 seconds. No account required.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div key={step.title} className="relative">
              <div
                className="glass-card rounded-xl p-6 transition-all duration-300 hover:border-primary/30 animate-slide-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className={`rounded-lg p-2.5 ${step.bgColor}`}>
                    <step.icon className={`h-5 w-5 ${step.iconColor}`} />
                  </div>
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    Step {i + 1}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>

              {i < steps.length - 1 && (
                <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 lg:block">
                  <ArrowRight className="h-5 w-5 text-border" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
