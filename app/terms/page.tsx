"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="mx-auto max-w-4xl px-4 pt-24 pb-16 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">Legal</Badge>
          <h1 className="text-4xl font-bold text-foreground mb-4">Terms of Service</h1>
          <p className="text-muted-foreground">Last updated: March 1, 2026</p>
        </div>

        <div className="glass-card rounded-2xl p-8 prose prose-invert max-w-none animate-slide-up">
          <h2 className="text-xl font-bold text-foreground mb-4">1. Acceptance of Terms</h2>
          <p className="text-muted-foreground mb-6">
            By accessing or using PriceRadar&apos;s services, you agree to be bound by these Terms of Service. 
            If you do not agree to these terms, please do not use our services.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">2. Description of Service</h2>
          <p className="text-muted-foreground mb-6">
            PriceRadar provides price tracking, deal alerts, and AI-powered price analysis for online products. 
            Our service aggregates pricing data from various retailers to help consumers make informed 
            purchasing decisions. We do not sell products directly.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">3. User Accounts</h2>
          <p className="text-muted-foreground mb-4">To use certain features, you may need to create an account. You agree to:</p>
          <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
            <li>Provide accurate and complete information</li>
            <li>Maintain the security of your account credentials</li>
            <li>Accept responsibility for all activities under your account</li>
            <li>Notify us immediately of any unauthorized use</li>
          </ul>

          <h2 className="text-xl font-bold text-foreground mb-4">4. Acceptable Use</h2>
          <p className="text-muted-foreground mb-4">You agree not to:</p>
          <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
            <li>Use our service for any illegal purpose</li>
            <li>Attempt to bypass or circumvent security measures</li>
            <li>Scrape or harvest data without permission</li>
            <li>Interfere with or disrupt our services</li>
            <li>Impersonate another person or entity</li>
          </ul>

          <h2 className="text-xl font-bold text-foreground mb-4">5. Intellectual Property</h2>
          <p className="text-muted-foreground mb-6">
            All content, features, and functionality of PriceRadar are owned by us and protected by 
            international copyright, trademark, and other intellectual property laws. You may not reproduce, 
            distribute, or create derivative works without our express permission.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">6. Disclaimer of Warranties</h2>
          <p className="text-muted-foreground mb-6">
            PriceRadar is provided &quot;as is&quot; without warranties of any kind. We do not guarantee the accuracy, 
            completeness, or reliability of pricing information. Prices displayed may vary from actual 
            retailer prices. Always verify prices before making a purchase.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">7. Limitation of Liability</h2>
          <p className="text-muted-foreground mb-6">
            We shall not be liable for any indirect, incidental, special, consequential, or punitive damages 
            resulting from your use of our service. Our total liability shall not exceed the amount you paid 
            us in the past twelve months.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">8. Termination</h2>
          <p className="text-muted-foreground mb-6">
            We may terminate or suspend your account at any time, with or without cause. Upon termination, 
            your right to use our service will cease immediately. You may also delete your account at any time.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">9. Changes to Terms</h2>
          <p className="text-muted-foreground mb-6">
            We reserve the right to modify these terms at any time. Continued use of the service after 
            changes constitutes acceptance of the new terms.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">10. Contact</h2>
          <p className="text-muted-foreground">
            For questions about these terms, please contact us at legal@priceradar.io
          </p>
        </div>
      </div>

      <Footer />
    </main>
  )
}
