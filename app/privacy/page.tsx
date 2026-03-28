"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="mx-auto max-w-4xl px-4 pt-24 pb-16 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">Legal</Badge>
          <h1 className="text-4xl font-bold text-foreground mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground">Last updated: March 1, 2026</p>
        </div>

        <div className="glass-card rounded-2xl p-8 prose prose-invert max-w-none animate-slide-up">
          <h2 className="text-xl font-bold text-foreground mb-4">1. Information We Collect</h2>
          <p className="text-muted-foreground mb-6">
            PriceRadar collects information that you provide directly to us, such as when you create an account, 
            set up price alerts, or contact us for support. This may include your email address and product 
            preferences. We also automatically collect certain information when you use our services, including 
            your browser type, device information, and usage patterns.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">2. How We Use Your Information</h2>
          <p className="text-muted-foreground mb-4">We use the information we collect to:</p>
          <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
            <li>Provide, maintain, and improve our services</li>
            <li>Send you price alerts and deal notifications</li>
            <li>Analyze usage patterns to improve user experience</li>
            <li>Communicate with you about updates and new features</li>
            <li>Detect and prevent fraud and abuse</li>
          </ul>

          <h2 className="text-xl font-bold text-foreground mb-4">3. Information Sharing</h2>
          <p className="text-muted-foreground mb-6">
            We do not sell your personal information to third parties. We may share your information with 
            service providers who assist us in operating our platform, but only to the extent necessary for 
            them to provide these services. We may also share information when required by law or to protect 
            our rights.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">4. Data Security</h2>
          <p className="text-muted-foreground mb-6">
            We implement industry-standard security measures to protect your personal information. This includes 
            encryption of data in transit and at rest, regular security audits, and access controls. However, 
            no method of transmission over the Internet is 100% secure.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">5. Your Rights</h2>
          <p className="text-muted-foreground mb-4">You have the right to:</p>
          <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
            <li>Access your personal data</li>
            <li>Correct inaccurate data</li>
            <li>Delete your account and data</li>
            <li>Export your data in a portable format</li>
            <li>Opt out of marketing communications</li>
          </ul>

          <h2 className="text-xl font-bold text-foreground mb-4">6. Cookies</h2>
          <p className="text-muted-foreground mb-6">
            We use cookies and similar tracking technologies to collect and store information about your 
            preferences and usage. You can control cookies through your browser settings, though this may 
            affect the functionality of our services.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">7. Changes to This Policy</h2>
          <p className="text-muted-foreground mb-6">
            We may update this privacy policy from time to time. We will notify you of any changes by posting 
            the new privacy policy on this page and updating the &quot;Last updated&quot; date.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">8. Contact Us</h2>
          <p className="text-muted-foreground">
            If you have any questions about this privacy policy, please contact us at privacy@priceradar.io
          </p>
        </div>
      </div>

      <Footer />
    </main>
  )
}
