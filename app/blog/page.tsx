"use client"

import { Calendar, Clock, ArrowRight, Tag, User } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const posts = [
  {
    id: 1,
    title: "How We Detected $2M in Fake Discounts This Black Friday",
    excerpt: "Our AI analyzed 500,000 deals and found that 23% of 'discounts' were artificially inflated. Here's what we discovered.",
    image: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800&h=400&fit=crop",
    category: "Research",
    author: "Alex Chen",
    date: "Feb 28, 2026",
    readTime: "8 min read",
  },
  {
    id: 2,
    title: "The Psychology Behind Flash Sales: Why We Buy Things We Don't Need",
    excerpt: "Understanding the tactics retailers use to create urgency and how to protect yourself from impulse purchases.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop",
    category: "Consumer Tips",
    author: "Sarah Johnson",
    date: "Feb 25, 2026",
    readTime: "6 min read",
  },
  {
    id: 3,
    title: "AI Price Prediction: How Our Model Achieves 94% Accuracy",
    excerpt: "A deep dive into the machine learning techniques behind our price drop predictions.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
    category: "Technology",
    author: "Michael Park",
    date: "Feb 20, 2026",
    readTime: "10 min read",
  },
  {
    id: 4,
    title: "Best Time to Buy Electronics in 2026: Complete Guide",
    excerpt: "We analyzed 3 years of pricing data to find the optimal time to purchase TVs, laptops, phones, and more.",
    image: "https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=800&h=400&fit=crop",
    category: "Guides",
    author: "Emma Wilson",
    date: "Feb 15, 2026",
    readTime: "12 min read",
  },
  {
    id: 5,
    title: "Amazon Prime Day 2026: What We're Predicting",
    excerpt: "Based on historical data, here are the categories and products we expect to see the biggest discounts.",
    image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=800&h=400&fit=crop",
    category: "Predictions",
    author: "Alex Chen",
    date: "Feb 10, 2026",
    readTime: "7 min read",
  },
  {
    id: 6,
    title: "How to Set Smart Price Alerts That Actually Work",
    excerpt: "Tips for setting effective price alerts that notify you when deals are genuinely worth it.",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=400&fit=crop",
    category: "How-To",
    author: "Sarah Johnson",
    date: "Feb 5, 2026",
    readTime: "5 min read",
  },
]

const categories = ["All", "Research", "Consumer Tips", "Technology", "Guides", "Predictions", "How-To"]

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-12 animate-fade-in">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">Blog</Badge>
          <h1 className="text-4xl font-bold text-foreground md:text-5xl mb-4">
            Insights & <span className="gradient-text">Stories</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Expert analysis on pricing trends, shopping strategies, and the latest in e-commerce.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                cat === "All"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        <div className="glass-card rounded-2xl overflow-hidden mb-12 animate-slide-up">
          <div className="grid md:grid-cols-2">
            <div className="relative h-64 md:h-auto">
              <Image src={posts[0].image} alt={posts[0].title} fill className="object-cover" />
            </div>
            <div className="p-8">
              <Badge className="mb-3 bg-accent/20 text-accent border-accent/30">{posts[0].category}</Badge>
              <h2 className="text-2xl font-bold text-foreground mb-3">{posts[0].title}</h2>
              <p className="text-muted-foreground mb-4">{posts[0].excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1"><User className="h-4 w-4" /> {posts[0].author}</span>
                <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {posts[0].date}</span>
                <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {posts[0].readTime}</span>
              </div>
              <Button className="cta-gradient text-primary-foreground font-semibold border-0 gap-2">
                Read Article <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.slice(1).map((post, i) => (
            <article key={post.id} className="glass-card rounded-xl overflow-hidden animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="relative h-48">
                <Image src={post.image} alt={post.title} fill className="object-cover" />
                <Badge className="absolute top-3 left-3 bg-card/80 backdrop-blur text-foreground border-0">{post.category}</Badge>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{post.author}</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" className="border-border">
            Load More Articles
          </Button>
        </div>
      </div>

      <Footer />
    </main>
  )
}
