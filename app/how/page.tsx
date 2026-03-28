import { Navbar } from "@/components/navbar"
import { HowItWorks } from "@/components/how-it-works"
import { Footer } from "@/components/footer"

export default function HowPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20">
        <HowItWorks />

        {/* Additional FAQ section */}
        <section className="px-4 pb-20 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center text-2xl font-bold text-foreground">Frequently Asked Questions</h2>
            <div className="flex flex-col gap-4">
              {[
                {
                  q: "Do I need an account?",
                  a: "No. PriceRadar works without any login. Just paste a product link and get instant analysis. For price alerts, we only need your email.",
                },
                {
                  q: "How does AI detect fake discounts?",
                  a: "Our AI compares the claimed 'original price' against actual price history. If a store inflates the price before a sale, we flag it.",
                },
                {
                  q: "Which stores are supported?",
                  a: "We track products from Amazon (US, UK, DE, IN, and more), Best Buy, Walmart, B&H Photo, and 20+ other stores across multiple countries.",
                },
                {
                  q: "How accurate are AI predictions?",
                  a: "Our models achieve 94.2% accuracy on average for deal verdicts and 92.5% for price forecasting, trained on 12.5M+ data points.",
                },
                {
                  q: "How do price alerts work?",
                  a: "Set a target price and your email. When the product drops to your target, we send you an email with a direct link to the deal. No login needed.",
                },
              ].map((faq) => (
                <div key={faq.q} className="glass-card rounded-xl p-5">
                  <h3 className="mb-2 font-semibold text-foreground">{faq.q}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
