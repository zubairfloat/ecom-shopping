
"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Box, Cpu, ShieldCheck } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-background">
      {/* Background kinetic effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-primary/20 blur-[120px] rounded-full opacity-50" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-secondary/20 blur-[100px] rounded-full opacity-30 animate-pulse" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-accent mb-6 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            NEXUS ENGINE V2.0 IS NOW LIVE
          </div>
          
          <h1 className="font-headline text-5xl md:text-8xl lg:text-9xl mb-8 tracking-tighter leading-[0.9] text-white">
            THE FUTURE OF <br />
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">ENTERPRISE</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-12 font-body font-normal">
            High-performance infrastructure for the next generation of commerce. 
            Deployed at scale, managed by AI, and secured with quantum-grade protocols.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-white rounded-xl shadow-xl shadow-primary/20">
              <Link href="#catalog" className="flex items-center gap-2">
                Explore Catalog <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="h-14 px-8 text-lg glass-morphism border-white/10 text-white hover:bg-white/5 rounded-xl">
              Request Enterprise Demo
            </Button>
          </div>
        </motion.div>

        {/* Feature badges */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          <div className="flex flex-col items-center gap-3 p-6 rounded-2xl glass-morphism">
            <Cpu className="w-8 h-8 text-primary" />
            <h3 className="font-subheadline text-white font-bold">Commerce Intelligence</h3>
            <p className="text-sm text-muted-foreground">AI-driven bundle matching and predictive conversion scoring.</p>
          </div>
          <div className="flex flex-col items-center gap-3 p-6 rounded-2xl glass-morphism">
            <Box className="w-8 h-8 text-secondary" />
            <h3 className="font-subheadline text-white font-bold">Dynamic Logistics</h3>
            <p className="text-sm text-muted-foreground">Real-time ETA confidence and adaptive shipping intelligence.</p>
          </div>
          <div className="flex flex-col items-center gap-3 p-6 rounded-2xl glass-morphism">
            <ShieldCheck className="w-8 h-8 text-accent" />
            <h3 className="font-subheadline text-white font-bold">Identity Trust</h3>
            <p className="text-sm text-muted-foreground">Stripe-powered identity verification and secure payment flow.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
