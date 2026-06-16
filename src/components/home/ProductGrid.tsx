
"use client";

import { motion } from "framer-motion";
import { PRODUCT_CATALOG, Product } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Plus, ArrowUpRight } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

export function ProductGrid() {
  const addItem = useCartStore((state) => state.addItem);
  const { toast } = useToast();

  const handleAddToCart = (product: Product) => {
    addItem(product);
    toast({
      title: "Module Synchronized",
      description: `${product.name} has been added to your cart orchestration.`,
    });
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemAnim = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <section id="catalog" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="font-headline text-4xl md:text-5xl text-white mb-4">Discovery Architecture</h2>
            <p className="text-muted-foreground max-w-xl">
              Advanced catalog filtering with sub-millisecond responsiveness. 
              Discover high-performance infrastructure components for your stack.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="glass border-white/10 text-white rounded-xl">Filter by Category</Button>
            <Button variant="outline" className="glass border-white/10 text-white rounded-xl">Sort: Priority</Button>
          </div>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {PRODUCT_CATALOG.map((product, idx) => (
            <motion.div key={product.id} variants={itemAnim}>
              <Card className="group relative overflow-hidden glass-morphism border-white/5 hover:border-primary/50 transition-all duration-500 h-full flex flex-col">
                <div className="relative aspect-square overflow-hidden">
                  <motion.img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-60" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-[10px] font-bold text-accent tracking-widest uppercase">
                      {product.category}
                    </span>
                  </div>
                </div>

                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-headline text-xl text-white group-hover:text-primary transition-colors">{product.name}</h3>
                    <Link href={`/products/${product.id}`}>
                      <ArrowUpRight className="w-5 h-5 text-muted-foreground hover:text-white transition-colors" />
                    </Link>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-6 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {product.stats?.map((stat, i) => (
                      <div key={i} className="p-3 rounded-lg bg-white/5 border border-white/5">
                        <span className="block text-[10px] text-muted-foreground uppercase mb-1">{stat.label}</span>
                        <span className="block text-sm font-subheadline font-bold text-white">{stat.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <span className="block text-[10px] text-muted-foreground uppercase tracking-widest">Pricing</span>
                      <span className="text-2xl font-code text-white">${product.price.toLocaleString()}</span>
                    </div>
                    <Button 
                      onClick={() => handleAddToCart(product)}
                      className="bg-primary hover:bg-primary/80 text-white rounded-xl shadow-lg shadow-primary/20"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add to Grid
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
