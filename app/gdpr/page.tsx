"use client"

import { Shield, Download, Trash2, Eye, Edit, Ban, Mail } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const rights = [
  { icon: Eye, title: "Right to Access", desc: "You can request a copy of all personal data we hold about you" },
  { icon: Edit, title: "Right to Rectification", desc: "You can request corrections to any inaccurate personal data" },
  { icon: Trash2, title: "Right to Erasure", desc: "You can request deletion of your personal data ('right to be forgotten')" },
  { icon: Ban, title: "Right to Restrict", desc: "You can request that we limit how we use your data" },
  { icon: Download, title: "Right to Portability", desc: "You can receive your data in a portable format" },
  { icon: Mail, title: "Right to Object", desc: "You can object to certain processing activities" },
]

export default function GDPRPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="mx-auto max-w-4xl px-4 pt-24 pb-16 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">Legal</Badge>
          <h1 className="text-4xl font-bold text-foreground mb-4">GDPR Compliance</h1>
          <p className="text-muted-foreground">Your data rights under the General Data Protection Regulation</p>
        </div>

        {/* Intro */}
        <div className="glass-card rounded-2xl p-8 mb-8 animate-slide-up">
          <div className="flex items-start gap-4">
            <Shield className="h-10 w-10 text-primary flex-shrink-0" />
            <div>
              <h2 className="text-xl font-bold text-foreground mb-2">Our Commitment to Your Privacy</h2>
              <p className="text-muted-foreground">
                PriceRadar is committed to protecting your personal data and respecting your privacy rights 
                under the General Data Protection Regulation (GDPR). This page explains your rights and how 
                we handle your data in compliance with GDPR requirements.
              </p>
            </div>
          </div>
        </div>

        {/* Your Rights */}
        <h2 className="text-2xl font-bold text-foreground text-center mb-8">Your Data Rights</h2>
        <div className="grid md:grid-cols-2 gap-4 mb-12">
          {rights.map((right, i) => (
            <div key={i} className="glass-card rounded-xl p-5 animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="flex items-start gap-3">
                <right.icon className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{right.title}</h3>
                  <p className="text-sm text-muted-foreground">{right.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Details */}
        <div className="glass-card rounded-2xl p-8 prose prose-invert max-w-none animate-slide-up">
          <h2 className="text-xl font-bold text-foreground mb-4">Legal Basis for Processing</h2>
          <p className="text-muted-foreground mb-4">We process your personal data based on:</p>
          <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
            <li><strong>Consent:</strong> When you sign up for price alerts or newsletters</li>
            <li><strong>Contract:</strong> When you create an account and use our services</li>
            <li><strong>Legitimate Interest:</strong> To improve our services and prevent fraud</li>
            <li><strong>Legal Obligation:</strong> When required by law</li>
          </ul>

          <h2 className="text-xl font-bold text-foreground mb-4">Data We Collect</h2>
          <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
            <li>Email address (for account and alerts)</li>
            <li>Product preferences and saved items</li>
            <li>Usage data (pages visited, features used)</li>
            <li>Device and browser information</li>
            <li>IP address (for security and fraud prevention)</li>
          </ul>

          <h2 className="text-xl font-bold text-foreground mb-4">Data Retention</h2>
          <p className="text-muted-foreground mb-6">
            We retain your personal data for as long as your account is active or as needed to provide 
            you services. You can request deletion of your data at any time. After account deletion, 
            we may retain some data for up to 30 days for legal and security purposes.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">International Data Transfers</h2>
          <p className="text-muted-foreground mb-6">
            Your data may be transferred to and processed in countries outside the European Economic Area. 
            When we do this, we ensure appropriate safeguards are in place, such as Standard Contractual 
            Clauses approved by the European Commission.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">Data Protection Officer</h2>
          <p className="text-muted-foreground mb-6">
            For GDPR-related inquiries, you can contact our Data Protection Officer at dpo@priceradar.io
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">Making a Request</h2>
          <p className="text-muted-foreground mb-4">
            To exercise any of your rights, please contact us using the button below. We will respond to 
            your request within 30 days. You may also lodge a complaint with your local data protection 
            authority if you believe we have not handled your request properly.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <Button className="cta-gradient text-primary-foreground font-semibold border-0 gap-2">
            <Mail className="h-4 w-4" />
            Submit a Data Request
          </Button>
        </div>
      </div>

      <Footer />
    </main>
  )
}
