"use client"

import { useState } from "react"
import { Send, Building2, Mail, DollarSign, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function AdvertisePage() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-4xl px-4 pt-24 pb-16 lg:px-8">
        <div className="mb-12 text-center animate-fade-in">
          <h1 className="mb-3 text-3xl font-bold text-foreground md:text-4xl text-balance">
            Advertise on <span className="gradient-text">PriceRadar</span>
          </h1>
          <p className="text-muted-foreground text-pretty max-w-2xl mx-auto">
            Reach 2.8M+ active shoppers who are ready to buy. Our audience is high-intent,
            comparison-shopping consumers looking for the best deals.
          </p>
        </div>

        {/* Stats */}
        <div className="mb-12 grid gap-4 sm:grid-cols-3">
          {[
            { value: "2.8M+", label: "Products Tracked" },
            { value: "500K+", label: "Monthly Visitors" },
            { value: "20+", label: "Countries" },
          ].map((stat) => (
            <div key={stat.label} className="glass-card rounded-xl p-6 text-center">
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Ad Positions */}
        <div className="mb-12">
          <h2 className="mb-6 text-xl font-bold text-foreground">Ad Placements</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { position: "Homepage Banner", description: "Top of homepage, maximum visibility", price: "From $500/month" },
              { position: "Sidebar Ads", description: "Product pages & deal pages sidebar", price: "From $200/month" },
              { position: "Deals Inline", description: "Within the deals listing grid", price: "From $150/month" },
              { position: "Sponsored Deal", description: "Featured product in top deals section", price: "From $300/month" },
            ].map((ad) => (
              <div key={ad.position} className="glass-card rounded-xl p-5">
                <h3 className="mb-1 font-semibold text-foreground">{ad.position}</h3>
                <p className="mb-2 text-sm text-muted-foreground">{ad.description}</p>
                <p className="text-sm font-bold text-primary">{ad.price}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Lead Form */}
        <div className="glass-card rounded-2xl p-8">
          <h2 className="mb-6 text-xl font-bold text-foreground">Get in Touch</h2>
          {submitted ? (
            <div className="py-12 text-center animate-fade-in">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">
                <Send className="h-8 w-8 text-accent" />
              </div>
              <p className="text-lg font-semibold text-foreground">Request Submitted!</p>
              <p className="mt-2 text-sm text-muted-foreground">We{"'"}ll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSubmitted(true)
              }}
              className="flex flex-col gap-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="ad-company">Company Name</label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input id="ad-company" placeholder="Your company" className="bg-[#0F172A] border-border pl-10 text-foreground placeholder:text-muted-foreground" required />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="ad-email">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input id="ad-email" type="email" placeholder="you@company.com" className="bg-[#0F172A] border-border pl-10 text-foreground placeholder:text-muted-foreground" required />
                  </div>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="ad-budget">Monthly Budget</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="ad-budget" placeholder="e.g., $500" className="bg-[#0F172A] border-border pl-10 text-foreground placeholder:text-muted-foreground" />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="ad-message">Message</label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <textarea
                    id="ad-message"
                    rows={4}
                    placeholder="Tell us about your advertising goals..."
                    className="w-full rounded-md border border-border bg-[#0F172A] py-2 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
              <Button type="submit" className="cta-gradient text-primary-foreground font-semibold border-0 w-full sm:w-auto">
                Submit Request
              </Button>
            </form>
          )}
        </div>
      </div>

      <Footer />
    </main>
  )
}
