'use client';

import { use } from 'react';
import { Navbar } from "@/components/layout/Navbar";
import { PRODUCT_CATALOG } from "@/lib/mock-data";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Plus, 
  ArrowLeft, 
  ShieldCheck, 
  Zap, 
  Cpu, 
  Layers,
  Activity
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ProductBundleAnalysis } from "@/components/commerce-intelligence/ProductBundleAnalysis";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = PRODUCT_CATALOG.find((p) => p.id === id);
  const addItem = useCartStore((state) => state.addItem);

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
        <h1 className="text-4xl font-headline text-white mb-4">Error 404</h1>
        <p className="text-muted-foreground mb-8">Asset not found in catalog.</p>
        <Button asChild variant="outline" className="glass">
          <Link href="/">Return to Catalog</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6 container mx-auto">
        <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Catalog
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Product Image */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative aspect-square rounded-3xl overflow-hidden glass-morphism border-white/10"
          >
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 p-4 glass rounded-2xl border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-white uppercase tracking-widest">Active System Integration</span>
              </div>
              <Activity className="w-4 h-4 text-emerald-500" />
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="mb-6">
              <Badge variant="outline" className="glass text-accent border-accent/30 mb-4 px-3 py-1 uppercase tracking-widest text-[10px]">
                {product.category}
              </Badge>
              <h1 className="text-4xl md:text-6xl font-headline text-white mb-4 tracking-tighter leading-tight">
                {product.name}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">
                {product.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-10">
              {product.stats?.map((stat, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 group hover:border-primary/30 transition-colors">
                  <span className="block text-xs text-muted-foreground uppercase mb-1 tracking-widest">{stat.label}</span>
                  <span className="block text-xl font-bold text-white group-hover:text-primary transition-colors">{stat.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-auto">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <span className="text-xs text-muted-foreground uppercase tracking-widest block mb-1">Pricing Model</span>
                  <span className="text-4xl font-code text-white">${product.price.toLocaleString()}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-accent font-bold uppercase block mb-1">Architecture</span>
                  <span className="text-sm text-emerald-400 font-bold">Standard Deployment</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="flex-1 h-14 bg-primary hover:bg-primary/90 text-white rounded-2xl text-lg font-bold shadow-2xl shadow-primary/20"
                  onClick={() => addItem(product)}
                >
                  <Plus className="w-5 h-5 mr-2" /> Add to Workspace
                </Button>
                <Button size="lg" variant="outline" className="h-14 glass border-white/10 rounded-2xl px-8 hover:bg-white/10">
                  <ShieldCheck className="w-5 h-5 text-accent" />
                </Button>
              </div>
            </div>

            <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/5 flex gap-4 items-center">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">Nexus Trust Layer</h4>
                <p className="text-xs text-muted-foreground">Quantum-grade security protocols active for this transaction.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* AI Analysis Section */}
        <div className="mt-32">
          <Separator className="bg-white/10 mb-16" />
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Cpu className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-headline text-white tracking-tight">Intelligence Module Analysis</h2>
            </div>
            <p className="text-muted-foreground max-w-2xl">
              Our neural network has analyzed this product against the current catalog to suggest high-synergy architecture bundles.
            </p>
          </div>
          <ProductBundleAnalysis product={product} />
        </div>
      </div>
    </div>
  );
}