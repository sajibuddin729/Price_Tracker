"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"

export default function CookiesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="mx-auto max-w-4xl px-4 pt-24 pb-16 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">Legal</Badge>
          <h1 className="text-4xl font-bold text-foreground mb-4">Cookie Policy</h1>
          <p className="text-muted-foreground">Last updated: March 1, 2026</p>
        </div>

        <div className="glass-card rounded-2xl p-8 prose prose-invert max-w-none animate-slide-up">
          <h2 className="text-xl font-bold text-foreground mb-4">What Are Cookies?</h2>
          <p className="text-muted-foreground mb-6">
            Cookies are small text files stored on your device when you visit a website. They help us 
            provide you with a better experience by remembering your preferences and understanding how 
            you use our service.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">Types of Cookies We Use</h2>
          
          <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">Essential Cookies</h3>
          <p className="text-muted-foreground mb-4">
            These cookies are necessary for the website to function and cannot be switched off. They are 
            usually only set in response to actions made by you, such as setting your privacy preferences 
            or logging in.
          </p>

          <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">Performance Cookies</h3>
          <p className="text-muted-foreground mb-4">
            These cookies allow us to count visits and traffic sources so we can measure and improve the 
            performance of our site. They help us know which pages are the most and least popular and see 
            how visitors move around the site.
          </p>

          <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">Functional Cookies</h3>
          <p className="text-muted-foreground mb-4">
            These cookies enable the website to provide enhanced functionality and personalization. They 
            may be set by us or by third-party providers whose services we have added to our pages.
          </p>

          <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">Targeting Cookies</h3>
          <p className="text-muted-foreground mb-6">
            These cookies may be set through our site by our advertising partners. They may be used by 
            those companies to build a profile of your interests and show you relevant advertisements 
            on other sites.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">Managing Cookies</h2>
          <p className="text-muted-foreground mb-6">
            Most web browsers allow you to control cookies through their settings. You can set your 
            browser to refuse cookies or delete certain cookies. However, if you block or delete cookies, 
            some features of our website may not work properly.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">Third-Party Cookies</h2>
          <p className="text-muted-foreground mb-6">
            We use services from third parties who may also set cookies on your device. These include 
            analytics providers (such as Google Analytics) and social media platforms. We do not control 
            how these third parties use cookies, and you should check their privacy policies for more 
            information.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">Updates to This Policy</h2>
          <p className="text-muted-foreground mb-6">
            We may update this Cookie Policy from time to time. Any changes will be posted on this page 
            with an updated revision date.
          </p>

          <h2 className="text-xl font-bold text-foreground mb-4">Contact Us</h2>
          <p className="text-muted-foreground">
            If you have any questions about our use of cookies, please contact us at privacy@priceradar.io
          </p>
        </div>
      </div>

      <Footer />
    </main>
  )
}
