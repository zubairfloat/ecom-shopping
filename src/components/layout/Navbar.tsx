
"use client";

import Link from "next/link";
import { ShoppingCart, LayoutDashboard, Menu, Zap } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/button";
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { motion, useScroll, useTransform } from "framer-motion";

export function Navbar() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 100], [0, 1]);
  const blur = useTransform(scrollY, [0, 100], [0, 12]);
  
  const headerBg = useTransform(opacity, (o) => `rgba(15, 23, 42, ${0.7 * o})`);
  const headerBlur = useTransform(blur, (b) => `blur(${b}px)`);
  
  const itemCount = useCartStore((state) => state.getItemCount());
  const cartItems = useCartStore((state) => state.items);
  const total = useCartStore((state) => state.getTotal());

  return (
    <motion.header
      style={{
        backgroundColor: headerBg,
        backdropFilter: headerBlur,
      }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 transition-colors duration-300"
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <Zap className="text-white w-6 h-6 fill-white" />
            </div>
            <span className="font-headline text-xl tracking-tighter text-white">NEXUS</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <Link href="/" className="hover:text-white transition-colors">Catalog</Link>
            <Link href="/solutions" className="hover:text-white transition-colors">Solutions</Link>
            <Link href="/enterprise" className="hover:text-white transition-colors">Enterprise</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="hidden sm:flex items-center gap-2">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-white">
              <LayoutDashboard className="w-4 h-4 mr-2" />
              Intelligence
            </Button>
          </Link>
          
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="relative glass border-white/10">
                <ShoppingCart className="w-4 h-4" />
                {itemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 px-1.5 py-0.5 text-[10px] bg-primary hover:bg-primary">
                    {itemCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="glass-morphism border-white/10 text-white w-full sm:max-w-md">
              <SheetHeader>
                <SheetTitle className="text-white font-headline text-2xl">Cart Orchestration</SheetTitle>
              </SheetHeader>
              <div className="mt-8 flex flex-col h-[calc(100vh-200px)]">
                {cartItems.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
                    <ShoppingCart className="w-12 h-12 mb-4 opacity-20" />
                    <p>Your workspace is empty.</p>
                  </div>
                ) : (
                  <div className="flex-1 overflow-y-auto space-y-4 pr-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex gap-4 p-4 rounded-xl glass border-white/5">
                        <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-subheadline text-sm font-bold">{item.name}</h4>
                          <p className="text-xs text-muted-foreground line-clamp-1">{item.description}</p>
                          <div className="mt-2 flex items-center justify-between">
                            <span className="text-sm font-code text-accent">${item.price.toLocaleString()}</span>
                            <span className="text-xs">Qty: {item.quantity}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-auto border-t border-white/10 pt-6 space-y-4">
                  <div className="flex justify-between items-center text-lg font-headline">
                    <span>Total Throughput</span>
                    <span className="text-primary">${total.toLocaleString()}</span>
                  </div>
                  <Button asChild className="w-full h-12 bg-primary hover:bg-primary/80 text-white font-bold rounded-xl shadow-lg shadow-primary/20">
                    <Link href="/checkout">Initialize Checkout Sequence</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
