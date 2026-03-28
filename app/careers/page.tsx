"use client"

import { Briefcase, MapPin, Clock, ArrowRight, Heart, Zap, Users, Globe } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const benefits = [
  { icon: Heart, title: "Health & Wellness", desc: "Comprehensive health coverage, mental health support, and gym memberships" },
  { icon: Zap, title: "Growth & Learning", desc: "$5,000 annual learning budget, conference attendance, and mentorship programs" },
  { icon: Users, title: "Work-Life Balance", desc: "Flexible hours, remote-first culture, and unlimited PTO" },
  { icon: Globe, title: "Global Team", desc: "Work with talented people from 15+ countries across all time zones" },
]

const jobs = [
  {
    id: 1,
    title: "Senior ML Engineer",
    department: "Engineering",
    location: "Remote (US/EU)",
    type: "Full-time",
    description: "Build and optimize our price prediction models using state-of-the-art machine learning techniques.",
  },
  {
    id: 2,
    title: "Full Stack Developer",
    department: "Engineering",
    location: "Remote (Worldwide)",
    type: "Full-time",
    description: "Work on our Next.js frontend and Node.js backend to build features that help millions save money.",
  },
  {
    id: 3,
    title: "Product Designer",
    department: "Design",
    location: "Remote (US/EU)",
    type: "Full-time",
    description: "Design intuitive experiences for our web app and browser extension used by 500K+ users.",
  },
  {
    id: 4,
    title: "Data Analyst",
    department: "Data",
    location: "Remote (Worldwide)",
    type: "Full-time",
    description: "Analyze pricing trends and consumer behavior to drive product decisions and content strategy.",
  },
  {
    id: 5,
    title: "Technical Writer",
    department: "Content",
    location: "Remote (Worldwide)",
    type: "Contract",
    description: "Create documentation, guides, and blog content about our technology and pricing insights.",
  },
  {
    id: 6,
    title: "Customer Success Manager",
    department: "Operations",
    location: "Remote (US)",
    type: "Full-time",
    description: "Help enterprise customers get the most out of PriceRadar's API and analytics tools.",
  },
]

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">Careers</Badge>
          <h1 className="text-4xl font-bold text-foreground md:text-5xl mb-4">
            Join Our <span className="gradient-text">Mission</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Help us build technology that empowers consumers and makes online shopping fair for everyone.
          </p>
        </div>

        {/* Benefits */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">Why Work With Us</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {benefits.map((benefit, i) => (
              <div key={i} className="glass-card rounded-xl p-6 text-center animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <benefit.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Open Positions */}
        <div>
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">Open Positions</h2>
          <div className="space-y-4">
            {jobs.map((job, i) => (
              <div 
                key={job.id} 
                className="glass-card rounded-xl p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 animate-slide-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground">{job.title}</h3>
                    <Badge variant="outline" className="text-xs">{job.department}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{job.description}</p>
                  <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {job.location}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {job.type}</span>
                  </div>
                </div>
                <Button className="cta-gradient text-primary-foreground font-semibold border-0 gap-2 flex-shrink-0">
                  Apply Now <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center glass-card rounded-2xl p-8 animate-slide-up">
          <h3 className="text-xl font-bold text-foreground mb-2">Don&apos;t see the right role?</h3>
          <p className="text-muted-foreground mb-4">
            We&apos;re always looking for talented people. Send us your resume and let&apos;s talk!
          </p>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
            Send General Application
          </Button>
        </div>
      </div>

      <Footer />
    </main>
  )
}
