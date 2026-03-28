import Link from "next/link"
import { Radar, Twitter, Github, Mail } from "lucide-react"

const productLinks = [
  { label: "Price Tracking", href: "/price-tracking" },
  { label: "Deal Alerts", href: "/deal-alerts" },
  { label: "AI Verdicts", href: "/ai-verdicts" },
  { label: "Browser Extension", href: "/extension" },
]

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Advertise", href: "/advertise" },
]

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
  { label: "GDPR", href: "/gdpr" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link href="/" className="mb-4 flex items-center gap-2">
              <div className="flex items-center justify-center rounded-lg bg-primary/20 p-1.5">
                <Radar className="h-5 w-5 text-primary" />
              </div>
              <span className="text-lg font-bold text-foreground">
                Price<span className="gradient-text">Radar</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Track prices, detect fake discounts, and get AI-powered deal verdicts.
            </p>
            <div className="mt-4 flex gap-3">
              <Link href="#" className="rounded-lg bg-secondary p-2 text-muted-foreground transition-colors hover:text-primary hover:bg-secondary/80">
                <Twitter className="h-4 w-4" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="rounded-lg bg-secondary p-2 text-muted-foreground transition-colors hover:text-primary hover:bg-secondary/80">
                <Github className="h-4 w-4" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link href="#" className="rounded-lg bg-secondary p-2 text-muted-foreground transition-colors hover:text-primary hover:bg-secondary/80">
                <Mail className="h-4 w-4" />
                <span className="sr-only">Email</span>
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Product</h4>
            <ul className="flex flex-col gap-2.5">
              {productLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Company</h4>
            <ul className="flex flex-col gap-2.5">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Legal</h4>
            <ul className="flex flex-col gap-2.5">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2026 PriceRadar. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Tracking 2.8M+ products across 20+ countries
          </p>
        </div>
      </div>
    </footer>
  )
}
