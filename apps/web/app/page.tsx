import Link from 'next/link'
import { Bot, Sparkles, ShieldCheck, Zap, Globe, MessageSquare, ArrowRight, CheckCircle2 } from 'lucide-react'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex items-center justify-between h-16 px-4 mx-auto max-w-7xl">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground font-bold text-xl shadow-lg">
              N
            </div>
            <span className="text-xl font-bold tracking-tight">NEOLATTIC AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
            <Link href="#solutions" className="hover:text-primary transition-colors">Solutions</Link>
            <Link href="#integrations" className="hover:text-primary transition-colors">Integrations</Link>
            <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
            <Link href="/docs" className="hover:text-primary transition-colors">Documentation</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/auth/login" className="text-sm font-medium hover:text-primary transition-colors">
              Sign In
            </Link>
            <Link href="/auth/signup" className="px-4 py-2 text-sm font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 transition-all shadow-md shadow-primary/20">
              Get Started Free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
        <div className="container px-4 mx-auto max-w-7xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 text-xs font-semibold uppercase tracking-wider rounded-full bg-primary/10 text-primary border border-primary/20">
            <Sparkles className="w-3.5 h-3.5" /> Universal AI Assistant SaaS Platform
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.1]">
            One AI Platform. Every Business. <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Smarter Conversations.</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Empower your website, customers, and team with custom-trained AI assistants. Ingest documents, connect your website, and deploy intelligent chatbots in minutes.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/auth/signup" className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-primary-foreground bg-primary rounded-xl hover:bg-primary/90 transition-all shadow-xl shadow-primary/25 flex items-center justify-center gap-2">
              Start Free Trial <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="#demo" className="w-full sm:w-auto px-8 py-4 text-base font-semibold border border-border rounded-xl hover:bg-secondary/50 transition-all flex items-center justify-center gap-2">
              Live Chat Demo
            </Link>
          </div>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto text-muted-foreground text-sm font-medium">
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" /> No Code Required
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" /> pgvector RAG Grounding
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" /> Multi-Tenant SaaS
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" /> White-Label Widget
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section id="features" className="py-24 border-t border-border/40 bg-secondary/20">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Everything you need to automate support & sales</h2>
            <p className="mt-4 text-muted-foreground text-lg">Powerful features built for modern enterprises and fast-growing businesses.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                <Bot className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Advanced AI RAG Engine</h3>
              <p className="text-muted-foreground leading-relaxed">
                Connect PDF documents, product catalogues, website sitemaps, and FAQs. Our pgvector retrieval pipeline ensures accurate, hallucination-free answers.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Universal Chat Widget</h3>
              <p className="text-muted-foreground leading-relaxed">
                One snippet fits Shopify, WordPress, Wix, Next.js, and custom websites. Isolated via Shadow DOM to prevent CSS conflicts.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Support Inbox & Leads</h3>
              <p className="text-muted-foreground leading-relaxed">
                Seamless human handoff, conversation history review, lead capture forms, and real-time analytics tracking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12 bg-card">
        <div className="container px-4 mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground font-bold">
              N
            </div>
            <span className="font-bold text-foreground">NEOLATTIC AI</span>
            <span>© 2026 Neolatic. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
