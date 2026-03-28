"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Search, Menu, X, Radar, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "Deals", href: "/deals" },
  { label: "Top Drops", href: "/deals?sort=drops" },
  { label: "AI Insights", href: "/ai" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const handleCheckPrice = () => {
    if (pathname === "/") {
      // On home page, scroll to search input
      const searchInput = document.querySelector('input[placeholder*="Paste product URL"]') as HTMLInputElement
      if (searchInput) {
        searchInput.scrollIntoView({ behavior: "smooth", block: "center" })
        setTimeout(() => searchInput.focus(), 500)
      }
    } else {
      // Navigate to home and scroll
      router.push("/#check-price")
    }
    setMobileOpen(false)
  }

  const openAIChat = () => {
    // Find and click the floating chat button
    const chatButton = document.querySelector('[aria-label="Open AI Chat"]') as HTMLButtonElement
    if (chatButton) {
      chatButton.click()
    }
    setMobileOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-card">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center justify-center rounded-lg bg-primary/20 p-1.5">
            <Radar className="h-6 w-6 text-primary" />
          </div>
          <span className="text-xl font-bold text-foreground">
            Price<span className="gradient-text">Radar</span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={openAIChat}
            className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <MessageCircle className="h-4 w-4" />
            <span>AI Chat</span>
          </button>
          <Link href="/how" className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            <span>How it works</span>
          </Link>
          <Link href="/advertise">
            <span className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              Advertise
            </span>
          </Link>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-foreground hover:bg-secondary"
          >
            <Search className="h-5 w-5" />
            <span className="sr-only">Search</span>
          </Button>
          <Button 
            onClick={handleCheckPrice}
            className="cta-gradient text-primary-foreground font-semibold px-5 border-0"
          >
            Check Price
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="text-foreground md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          <span className="sr-only">Toggle menu</span>
        </Button>
      </nav>

      <div
        className={cn(
          "overflow-hidden transition-all duration-300 md:hidden",
          mobileOpen ? "max-h-80 border-t border-border" : "max-h-0"
        )}
      >
        <div className="flex flex-col gap-3 px-4 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={openAIChat}
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground text-left"
          >
            <MessageCircle className="h-4 w-4" />
            AI Chat
          </button>
          <Link href="/how" className="text-sm font-medium text-muted-foreground" onClick={() => setMobileOpen(false)}>How it works</Link>
          <Link href="/advertise" className="text-sm font-medium text-muted-foreground" onClick={() => setMobileOpen(false)}>Advertise</Link>
          <Button 
            onClick={handleCheckPrice}
            className="cta-gradient text-primary-foreground font-semibold mt-2 w-full border-0"
          >
            Check Price
          </Button>
        </div>
      </div>
    </header>
  )
}
