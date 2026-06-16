"use client";

import { useEffect, useState } from "react";
import { automatedProductBundleSuggestion, AutomatedProductBundleSuggestionOutput } from "@/ai/flows/automated-product-bundle-suggestion";
import { conversionDrivingBundleConfidenceScore, ConversionDrivingBundleConfidenceScoreOutput } from "@/ai/flows/conversion-driving-bundle-confidence-score";
import { PRODUCT_CATALOG, Product } from "@/lib/mock-data";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles, CheckCircle2, Zap, BrainCircuit, ChevronRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useCartStore } from "@/store/cart-store";

interface ProductBundleAnalysisProps {
  product: Product;
}

export function ProductBundleAnalysis({ product }: ProductBundleAnalysisProps) {
  const [suggestion, setSuggestion] = useState<AutomatedProductBundleSuggestionOutput | null>(null);
  const [analysisDetails, setAnalysisDetails] = useState<Record<string, ConversionDrivingBundleConfidenceScoreOutput>>({});
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    async function fetchAnalysis() {
      setLoading(true);
      try {
        const result = await automatedProductBundleSuggestion({
          currentProduct: {
            id: product.id,
            name: product.name,
            description: product.description,
            category: product.category,
            price: product.price
          },
          productCatalog: PRODUCT_CATALOG.map(p => ({
            id: p.id,
            name: p.name,
            description: p.description,
            category: p.category,
            price: p.price
          }))
        });

        setSuggestion(result);

        // Fetch deeper analysis for each suggested bundle
        const detailedAnalysis: Record<string, ConversionDrivingBundleConfidenceScoreOutput> = {};
        for (const bundle of result.suggestedBundles) {
          const analysis = await conversionDrivingBundleConfidenceScore({
            productName: product.name,
            productDescription: product.description,
            bundleItems: bundle.products.map(p => {
              const catalogItem = PRODUCT_CATALOG.find(ci => ci.id === p.productId);
              return {
                name: p.productName,
                description: catalogItem?.description || ""
              };
            })
          });
          detailedAnalysis[bundle.bundleName] = analysis;
        }
        setAnalysisDetails(detailedAnalysis);

      } catch (error) {
        toast({
          variant: "destructive",
          title: "Analysis Failure",
          description: "Intelligence module failed to initialize bundle matching."
        });
      } finally {
        setLoading(false);
      }
    }

    fetchAnalysis();
  }, [product.id]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[1, 2].map((i) => (
          <Skeleton key={i} className="h-[400px] w-full rounded-3xl glass-morphism border-white/5" />
        ))}
      </div>
    );
  }

  if (!suggestion || suggestion.suggestedBundles.length === 0) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {suggestion.suggestedBundles.map((bundle, idx) => {
        const detail = analysisDetails[bundle.bundleName];
        
        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="glass-morphism border-white/10 hover:border-primary/40 transition-all duration-500 h-full overflow-hidden flex flex-col group">
              <div className="p-6 bg-primary/5 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                    <BrainCircuit className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">Synergy Match</span>
                    <h3 className="text-xl font-headline text-white">{bundle.bundleName}</h3>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-primary/20 text-primary border-none text-sm px-3 py-1 font-code">
                  {detail ? detail.confidenceScore : Math.round(bundle.confidenceScore * 100)}%
                </Badge>
              </div>

              <CardContent className="p-8 flex-1 flex flex-col">
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-accent" />
                    <span className="text-xs font-bold text-accent uppercase tracking-widest">Merchandiser Logic</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed italic">
                    {detail?.reasoning || bundle.description}
                  </p>
                </div>

                <div className="space-y-3 mb-8">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block mb-4">Architecture Components</span>
                  {bundle.products.map((p, pIdx) => {
                    const catalogItem = PRODUCT_CATALOG.find(ci => ci.id === p.productId);
                    return (
                      <div key={pIdx} className="flex items-center justify-between group/item p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all">
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="w-4 h-4 text-accent" />
                          <span className="text-sm text-white font-medium">{p.productName}</span>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-8 px-2 text-xs text-muted-foreground hover:text-white"
                          onClick={() => catalogItem && addItem(catalogItem)}
                        >
                          Add Item <ChevronRight className="w-3 h-3 ml-1" />
                        </Button>
                      </div>
                    );
                  })}
                </div>

                <Button className="mt-auto w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/80 hover:to-secondary/80 text-white rounded-2xl py-7 font-bold text-lg shadow-xl shadow-primary/20 transition-all hover:scale-[1.02]">
                  Deploy Bundle Architecture
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}