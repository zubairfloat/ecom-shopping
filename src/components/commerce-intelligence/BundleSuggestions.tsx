
"use client";

import { useEffect, useState } from "react";
import { automatedProductBundleSuggestion, AutomatedProductBundleSuggestionOutput } from "@/ai/flows/automated-product-bundle-suggestion";
import { PRODUCT_CATALOG } from "@/lib/mock-data";
import { useCartStore } from "@/store/cart-store";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles, CheckCircle2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

export function BundleSuggestions() {
  const [suggestion, setSuggestion] = useState<AutomatedProductBundleSuggestionOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const cartItems = useCartStore((state) => state.items);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchBundles() {
      setLoading(true);
      try {
        const result = await automatedProductBundleSuggestion({
          cartItems: cartItems.map(item => ({
            productId: item.id,
            productName: item.name,
            quantity: item.quantity,
            price: item.price
          })),
          productCatalog: PRODUCT_CATALOG.map(p => ({
            id: p.id,
            name: p.name,
            description: p.description,
            category: p.category,
            price: p.price
          }))
        });
        setSuggestion(result);
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Intelligence Module Failure",
          description: "Could not generate bundle suggestions at this time."
        });
      } finally {
        setLoading(false);
      }
    }

    fetchBundles();
  }, [cartItems.length]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-[300px] w-full rounded-2xl glass-morphism border-white/5" />
        ))}
      </div>
    );
  }

  if (!suggestion || suggestion.suggestedBundles.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {suggestion.suggestedBundles.map((bundle, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: idx * 0.1 }}
        >
          <Card className="glass-morphism border-primary/20 hover:border-primary/50 transition-all duration-300 h-full overflow-hidden flex flex-col">
            <div className="p-4 bg-primary/5 border-b border-primary/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold text-white uppercase tracking-tighter">AI Recommended Bundle</span>
              </div>
              <Badge variant="secondary" className="bg-primary/20 text-primary border-none text-[10px]">
                {Math.round(bundle.confidenceScore * 100)}% Match
              </Badge>
            </div>
            <CardContent className="p-6 flex-1 flex flex-col">
              <h3 className="font-headline text-lg text-white mb-2">{bundle.bundleName}</h3>
              <p className="text-xs text-muted-foreground mb-6 line-clamp-2 italic leading-relaxed">
                "{bundle.description}"
              </p>
              
              <div className="space-y-3 mb-8">
                {bundle.products.map((p, pIdx) => (
                  <div key={pIdx} className="flex items-center justify-between text-sm py-2 px-3 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-white flex items-center gap-2">
                      <CheckCircle2 className="w-3 h-3 text-accent" />
                      {p.productName}
                    </span>
                    <span className="text-[10px] text-muted-foreground">Included</span>
                  </div>
                ))}
              </div>

              <Button className="mt-auto w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/80 hover:to-secondary/80 text-white rounded-xl py-6 font-bold">
                Deploy Bundle Architecture
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
