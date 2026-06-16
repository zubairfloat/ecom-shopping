
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { ProductGrid } from "@/components/home/ProductGrid";
import { BundleSuggestions } from "@/components/commerce-intelligence/BundleSuggestions";
import { ShieldCheck, Lock, Cpu, Globe } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      
      {/* AI Intelligence Section */}
      <div className="py-24 container mx-auto px-6">
        <div className="mb-12">
          <h2 className="font-headline text-3xl md:text-4xl text-white mb-2">Commerce Intelligence</h2>
          <p className="text-muted-foreground">AI-powered bundling for enterprise efficiency.</p>
        </div>
        <BundleSuggestions />
      </div>

      <ProductGrid />

      {/* Trust Section */}
      <section className="py-32 bg-white/[0.02] border-y border-white/5 overflow-hidden">
        <div className="container mx-auto px-6 relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full -mr-64 -mt-32" />
          
          <div className="max-w-4xl">
            <h2 className="font-headline text-4xl md:text-6xl text-white mb-8 tracking-tighter">
              TRUSTED BY THE <br /> 
              <span className="text-primary italic">NEW ECONOMY.</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-16 opacity-40">
              <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all cursor-default">
                <ShieldCheck className="w-6 h-6" /> <span className="font-bold tracking-tighter">VERCEL</span>
              </div>
              <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all cursor-default">
                <Lock className="w-6 h-6" /> <span className="font-bold tracking-tighter">STRIPE</span>
              </div>
              <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all cursor-default">
                <Cpu className="w-6 h-6" /> <span className="font-bold tracking-tighter">NVIDIA</span>
              </div>
              <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all cursor-default">
                <Globe className="w-6 h-6" /> <span className="font-bold tracking-tighter">LINEAR</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-20 border-t border-white/5 bg-background">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
              </div>
              <span className="font-headline text-xl text-white">NEXUS</span>
            </div>
            <p className="text-muted-foreground max-w-sm">
              The high-trust, high-performance commerce layer for the world's most innovative enterprises.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Intelligence Engine</li>
              <li>Bento Catalog</li>
              <li>Global Logistics</li>
              <li>Identity Trust</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Documentation</li>
              <li>API Reference</li>
              <li>Enterprise SLA</li>
              <li>Contact Status</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2025 Nexus Enterprise Systems. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Security Architecture</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
