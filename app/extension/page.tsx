"use client"

import { useState } from "react"
import { Chrome, Globe, Zap, Bell, BarChart3, Shield, Download, CheckCircle, Star, Loader2, FolderOpen, Settings } from "lucide-react"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const features = [
  { icon: Zap, title: "Instant Price Check", desc: "See price history and AI verdict on any product page" },
  { icon: Bell, title: "One-Click Alerts", desc: "Set price alerts without leaving the store website" },
  { icon: BarChart3, title: "Price Overlay", desc: "Historical chart appears right on the product page" },
  { icon: Shield, title: "Fake Discount Warning", desc: "Automatic alerts when a discount looks suspicious" },
]

const browsers = [
  { name: "Chrome", icon: Chrome, status: "Available", users: "450K+" },
  { name: "Firefox", icon: Globe, status: "Available", users: "120K+" },
  { name: "Edge", icon: Globe, status: "Available", users: "85K+" },
  { name: "Safari", icon: Globe, status: "Coming Soon", users: "-" },
]

const reviews = [
  { name: "Jessica M.", rating: 5, text: "Saved me $200 on a TV! The fake discount warning is a game-changer." },
  { name: "David K.", rating: 5, text: "I check every purchase now. Love seeing the price history instantly." },
  { name: "Maria S.", rating: 5, text: "Finally an extension that actually works. No bloat, just useful info." },
]

const installSteps = [
  { icon: Download, title: "Download", desc: "Click the download button to get the extension ZIP file" },
  { icon: FolderOpen, title: "Extract", desc: "Unzip the downloaded file to a folder on your computer" },
  { icon: Settings, title: "Enable Dev Mode", desc: "Go to chrome://extensions and enable 'Developer mode'" },
  { icon: Chrome, title: "Load Extension", desc: "Click 'Load unpacked' and select the extracted folder" },
]

export default function ExtensionPage() {
  const [downloading, setDownloading] = useState(false)
  const [downloaded, setDownloaded] = useState(false)

  const handleDownload = async () => {
    setDownloading(true)
    try {
      const response = await fetch('/api/extension/download')
      if (!response.ok) throw new Error('Download failed')
      
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'priceradar-extension.zip'
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
      
      setDownloaded(true)
      setTimeout(() => setDownloaded(false), 5000)
    } catch (error) {
      console.error('Download error:', error)
      alert('Failed to download extension. Please try again.')
    } finally {
      setDownloading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">Browser Extension</Badge>
          <h1 className="text-4xl font-bold text-foreground md:text-5xl mb-4">
            Price Intelligence While You <span className="gradient-text">Shop</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Our browser extension brings PriceRadar&apos;s AI directly to Amazon, eBay, and your favorite stores. 
            See price history, verdicts, and alerts without leaving the page.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Button 
              onClick={handleDownload}
              disabled={downloading}
              className="cta-gradient text-primary-foreground font-semibold px-8 py-6 text-lg border-0 gap-2"
            >
              {downloading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : downloaded ? (
                <CheckCircle className="h-5 w-5" />
              ) : (
                <Download className="h-5 w-5" />
              )}
              {downloading ? 'Downloading...' : downloaded ? 'Downloaded!' : 'Download Extension - Free'}
            </Button>
            <Button variant="outline" className="border-border px-8 py-6 text-lg gap-2" onClick={() => document.getElementById('install-guide')?.scrollIntoView({ behavior: 'smooth' })}>
              <Settings className="h-5 w-5" />
              Installation Guide
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-4">600K+ users • 4.8/5 rating • 100% free</p>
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

        {/* Demo */}
        <div className="glass-card rounded-2xl p-8 mb-16 animate-slide-up">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">See It In Action</h2>
              <p className="text-muted-foreground mb-6">
                When you visit a product page on Amazon, eBay, AliExpress, or other supported stores, 
                our extension automatically shows you:
              </p>
              <ul className="space-y-3">
                {[
                  "Current price vs. 30-day average",
                  "AI verdict: BUY, WAIT, or OK",
                  "Price history chart (up to 2 years)",
                  "Fake discount warnings",
                  "Quick price alert setup"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                    <CheckCircle className="h-4 w-4 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card rounded-xl p-4 bg-[#0F172A]">
              <div className="h-64 flex items-center justify-center border border-border/50 rounded-lg">
                <div className="text-center">
                  <Chrome className="h-16 w-16 text-primary/30 mx-auto mb-4" />
                  <p className="text-muted-foreground text-sm">Extension Preview</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Installation Guide */}
        <div id="install-guide" className="mb-16 scroll-mt-24">
          <h2 className="text-2xl font-bold text-foreground text-center mb-4">How to Install</h2>
          <p className="text-muted-foreground text-center mb-8 max-w-xl mx-auto">
            Since this is a developer version, follow these simple steps to install the extension manually.
          </p>
          <div className="grid md:grid-cols-4 gap-4">
            {installSteps.map((step, i) => (
              <div key={i} className="glass-card rounded-xl p-6 text-center animate-slide-up relative" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
                  {i + 1}
                </div>
                <step.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 glass-card rounded-xl p-6 bg-primary/5 border border-primary/20">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <Chrome className="h-5 w-5 text-primary" />
              Chrome / Edge Installation
            </h3>
            <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
              <li>Download the extension ZIP file using the button above</li>
              <li>Extract the ZIP file to a folder (e.g., Desktop/priceradar-extension)</li>
              <li>Open Chrome and go to <code className="bg-secondary px-2 py-0.5 rounded text-xs">chrome://extensions</code></li>
              <li>Enable &quot;Developer mode&quot; toggle in the top right corner</li>
              <li>Click &quot;Load unpacked&quot; button</li>
              <li>Select the extracted folder and click &quot;Select Folder&quot;</li>
              <li>The PriceRadar extension icon will appear in your toolbar!</li>
            </ol>
          </div>
        </div>

        {/* Browsers */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">Available On</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {browsers.map((browser, i) => (
              <div key={i} className="glass-card rounded-xl p-6 text-center animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <browser.icon className="h-12 w-12 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-foreground">{browser.name}</h3>
                <Badge className={`my-2 ${browser.status === "Available" ? "bg-accent/20 text-accent border-accent/30" : "bg-secondary text-muted-foreground"}`}>
                  {browser.status}
                </Badge>
                {browser.users !== "-" && (
                  <p className="text-xs text-muted-foreground">{browser.users} users</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">What Users Say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <div key={i} className="glass-card rounded-xl p-6 animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-[#FACC15] text-[#FACC15]" />
                  ))}
                </div>
                <p className="text-foreground mb-3">&quot;{review.text}&quot;</p>
                <p className="text-sm text-muted-foreground">{review.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center glass-card rounded-2xl p-8 animate-slide-up">
          <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Save Money?</h2>
          <p className="text-muted-foreground mb-6">
            Join 600,000+ smart shoppers who use PriceRadar every day.
          </p>
          <Button 
            onClick={handleDownload}
            disabled={downloading}
            className="cta-gradient text-primary-foreground font-semibold px-8 py-6 text-lg border-0 gap-2"
          >
            {downloading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : downloaded ? (
              <CheckCircle className="h-5 w-5" />
            ) : (
              <Download className="h-5 w-5" />
            )}
            {downloading ? 'Downloading...' : downloaded ? 'Downloaded!' : 'Download Free Extension'}
          </Button>
        </div>
      </div>

      <Footer />
    </main>
  )
}
