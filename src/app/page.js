import Link from "next/link";
import { ArrowRight, BarChart3, Globe, Shield, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col pt-12">
      {/* Dynamic Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none -z-10 mix-blend-screen"></div>

      {/* Navigation */}
      <header className="container mx-auto px-6 py-4 flex items-center justify-between z-10 glass border-b border-white/5 rounded-2xl max-w-7xl">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(37,99,235,0.5)]">
            <BarChart3 size={20} />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            AdMetrics SaaS
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="#features" className="hover:text-white transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
          <Link href="#testimonials" className="hover:text-white transition-colors">Customers</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">
            Sign In
          </Link>
          <Link href="/dashboard" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]">
            Go to Dashboard
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 container mx-auto px-6 mt-24 max-w-7xl">
        <section className="text-center md:pt-16 pb-32">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium">
            <Zap size={16} />
            <span>Now integrating with Meta, Google Ads & WhatsApp</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            The Ultimate <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Marketing Analytics SaaS
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Consolidate your Meta, Google Ads, and WhatsApp campaign data into one stunning dashboard. Track ROAS, CPR, and Clicks in real-time.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard" className="flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-xl text-base font-bold transition-transform hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.2)] w-full sm:w-auto">
              Start Free Trial <ArrowRight size={20} />
            </Link>
            <Link href="#pricing" className="flex items-center justify-center gap-2 glass border border-white/10 text-white px-8 py-4 rounded-xl text-base font-bold transition-all hover:bg-white/5 w-full sm:w-auto">
              View Pricing
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 border-t border-white/5">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-wide">Why Choose AdMetrics?</h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">Everything you need to launch, scale, and optimize your marketing operations effortlessly.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Globe, title: "Multi-Platform Sync", desc: "Connect Meta, Google Ads, and WhatsApp APIs with zero code." },
              { icon: Zap, title: "Real-time Analytics", desc: "Watch your clicks, CTR, and CPR update live as customers interact." },
              { icon: Shield, title: "Enterprise Grade Security", desc: "Your API keys and data are encrypted with bank-level protocols." }
            ].map((feature, i) => (
              <div key={i} className="glass p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-colors group">
                <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="text-blue-400" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 border-t border-white/5">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-wide">Simple, Transparent Pricing</h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">Scale your business with plans designed for growth.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Basic Plan */}
            <div className="glass p-8 rounded-2xl border border-white/5 flex flex-col">
              <h3 className="text-2xl font-bold mb-2">Startup</h3>
              <p className="text-muted-foreground mb-6">Perfect for small teams starting out.</p>
              <div className="text-4xl font-extrabold mb-6">$29<span className="text-lg font-medium text-muted-foreground">/mo</span></div>
              <ul className="space-y-4 mb-8 flex-1 text-sm text-foreground">
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div> Up to 3 API integrations</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div> 10,000 requests/month</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div> 24h Data Refresh</li>
              </ul>
              <button className="w-full py-3 rounded-xl border border-white/10 font-semibold hover:bg-white/5 transition-colors">Choose Startup</button>
            </div>

            {/* Pro Plan */}
            <div className="glass p-8 rounded-2xl border border-blue-500/50 flex flex-col relative transform md:-translate-y-4 shadow-[0_0_40px_rgba(37,99,235,0.15)]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold mb-2">Growth</h3>
              <p className="text-muted-foreground mb-6">For scaling agencies and businesses.</p>
              <div className="text-4xl font-extrabold mb-6">$99<span className="text-lg font-medium text-muted-foreground">/mo</span></div>
              <ul className="space-y-4 mb-8 flex-1 text-sm text-foreground">
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div> Unlimited API integrations</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div> 100,000 requests/month</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div> 1-Hour Data Refresh</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div> Custom Dashboard Themes</li>
              </ul>
              <button className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold transition-colors shadow-[0_0_15px_rgba(37,99,235,0.4)]">Get Growth</button>
            </div>

            {/* Enterprise Plan */}
            <div className="glass p-8 rounded-2xl border border-white/5 flex flex-col">
              <h3 className="text-2xl font-bold mb-2">Enterprise</h3>
              <p className="text-muted-foreground mb-6">Dedicated support and infrastructure.</p>
              <div className="text-4xl font-extrabold mb-6">$299<span className="text-lg font-medium text-muted-foreground">/mo</span></div>
              <ul className="space-y-4 mb-8 flex-1 text-sm text-foreground">
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div> Everything in Growth</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div> Unlimited requests</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div> Real-time WebSockets</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div> Dedicated Account Manager</li>
              </ul>
              <button className="w-full py-3 rounded-xl border border-white/10 font-semibold hover:bg-white/5 transition-colors">Contact Sales</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-12 mt-20">
        <div className="container mx-auto px-6 max-w-7xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <BarChart3 className="text-blue-500" size={24} />
            <span className="text-xl font-bold">AdMetrics</span>
          </div>
          <p className="text-muted-foreground text-sm">© 2026 AdMetrics SaaS. All rights reserved.</p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
