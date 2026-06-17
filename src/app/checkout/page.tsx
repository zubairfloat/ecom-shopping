
"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCartStore } from "@/store/cart-store";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle2, 
  CreditCard, 
  ShieldCheck, 
  Truck, 
  Lock,
  ArrowRight,
  ChevronLeft,
  Zap,
  Apple,
  SmartphoneNfc,
  Layers,
  Building2,
  Wallet,
  ShoppingBag,
  Clock,
  QrCode,
  FileText
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

const STEPS = ["Identity", "Logistics", "Payment"];

const DELIVERY_OPTIONS = [
  { id: "std", tier: "Standard", eta: "5-7 Days", cost: "Included", price: 0, confidence: "99.2%" },
  { id: "exp", tier: "Express", eta: "48 Hours", cost: "$149.00", price: 149, confidence: "99.8%" },
  { id: "day", tier: "Same-Day", eta: "Today", cost: "$599.00", price: 599, confidence: "94.5%" },
];

const PAYMENT_METHODS = [
  { id: "stripe", name: "Credit Card / Stripe", icon: CreditCard, provider: "Secure Gateway", color: "text-blue-400" },
  { id: "apple", name: "Apple Pay", icon: Apple, provider: "Apple Inc.", color: "text-white" },
  { id: "google", name: "Google Pay", icon: SmartphoneNfc, provider: "Google Cloud", color: "text-emerald-400" },
  { id: "paypal", name: "PayPal", icon: Wallet, provider: "Digital Wallet", color: "text-blue-500" },
  { id: "klarna", name: "Klarna", icon: ShoppingBag, provider: "Smoooth Payments", color: "text-pink-400" },
  { id: "afterpay", name: "Afterpay", icon: Clock, provider: "BNPL Suite", color: "text-teal-400" },
  { id: "affirm", name: "Affirm", icon: Zap, provider: "BNPL Layer", color: "text-indigo-400" },
  { id: "progressive", name: "Progressive Leasing", icon: Layers, provider: "Enterprise Lease", color: "text-orange-400" },
];

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [selectedDeliveryId, setSelectedDeliveryId] = useState("exp");
  const [selectedPaymentId, setSelectedPaymentId] = useState("stripe");
  const [orderNumber] = useState(() => `NX-${Math.floor(100000 + Math.random() * 900000)}`);
  
  const cartItems = useCartStore((state) => state.items);
  const total = useCartStore((state) => state.getTotal());
  const clearCart = useCartStore((state) => state.clearCart);

  const selectedDelivery = DELIVERY_OPTIONS.find(opt => opt.id === selectedDeliveryId) || DELIVERY_OPTIONS[1];

  const nextStep = () => {
    if (currentStep === STEPS.length - 1) {
      executeTransaction();
    } else {
      setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    }
  };

  const executeTransaction = () => {
    setIsProcessing(true);
    // Simulate enterprise transaction processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsCompleted(true);
      clearCart();
    }, 2500);
  };

  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <div className="pt-32 pb-20 px-6 container mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto glass-morphism border-primary/20 rounded-3xl p-12 text-center"
          >
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-4xl font-headline text-white mb-4 tracking-tighter">Transaction Secured</h1>
            <p className="text-muted-foreground mb-8 text-lg">Your enterprise deployment has been initialized. Reference ID: <span className="text-white font-code">{orderNumber}</span></p>
            
            <div className="space-y-4 mb-12 text-left bg-white/5 p-6 rounded-2xl border border-white/5">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Status</span>
                <span className="text-emerald-400 font-bold uppercase tracking-widest text-[10px]">Processing Deployment</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Estimated Activation</span>
                <span className="text-white">{selectedDelivery.eta}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Network Protocol</span>
                <span className="text-white uppercase font-code text-xs">{selectedPaymentId} tunnel</span>
              </div>
              <Separator className="bg-white/10" />
              <div className="flex justify-between font-bold">
                <span className="text-white">Settled Amount</span>
                <span className="text-primary">${(total + selectedDelivery.price).toLocaleString()}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button asChild variant="outline" className="glass border-white/10 h-12 rounded-xl">
                <Link href="/dashboard">
                  <FileText className="w-4 h-4 mr-2" /> Receipt
                </Link>
              </Button>
              <Button asChild className="bg-primary hover:bg-primary/80 h-12 rounded-xl">
                <Link href="/">
                  Return to Catalog <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6 container mx-auto">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12">
          {/* Main Checkout Flow */}
          <div className="flex-1 space-y-12">
            {/* Step Indicators */}
            <div className="flex items-center justify-between max-w-md mx-auto">
              {STEPS.map((step, idx) => (
                <div key={step} className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${idx === currentStep ? 'bg-primary border-primary text-white shadow-[0_0_15px_rgba(79,70,229,0.4)]' : idx < currentStep ? 'bg-accent border-accent text-white' : 'border-white/10 text-muted-foreground'}`}>
                    {idx < currentStep ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                  </div>
                  <span className={`hidden sm:block text-sm font-medium ${idx === currentStep ? 'text-white' : 'text-muted-foreground'}`}>{step}</span>
                  {idx < STEPS.length - 1 && <div className="w-8 h-px bg-white/10 mx-2" />}
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-morphism border-white/5 rounded-3xl p-8 md:p-12"
              >
                {currentStep === 0 && (
                  <div className="space-y-8">
                    <div className="flex items-center gap-4 mb-4">
                      <ShieldCheck className="w-8 h-8 text-primary" />
                      <h2 className="text-2xl font-headline text-white">Identity Verification</h2>
                    </div>
                    <p className="text-muted-foreground text-sm">Establish your enterprise profile to initialize the secure transaction tunnel.</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Legal Name</label>
                        <Input className="glass border-white/10 h-12 text-white" placeholder="Satoshi Nakamoto" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Enterprise Email</label>
                        <Input className="glass border-white/10 h-12 text-white" placeholder="satoshi@nexus.io" />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Company TIN / Registration</label>
                        <Input className="glass border-white/10 h-12 text-white" placeholder="NX-8821-4402" />
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="space-y-8">
                    <div className="flex items-center gap-4 mb-4">
                      <Truck className="w-8 h-8 text-secondary" />
                      <h2 className="text-2xl font-headline text-white">Logistics Intelligence</h2>
                    </div>
                    
                    <div className="space-y-4">
                      {DELIVERY_OPTIONS.map((item) => (
                        <div 
                          key={item.id} 
                          onClick={() => setSelectedDeliveryId(item.id)}
                          className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between ${selectedDeliveryId === item.id ? 'border-primary bg-primary/5' : 'border-white/5 hover:border-white/10 bg-white/5'}`}
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selectedDeliveryId === item.id ? 'border-primary' : 'border-white/20'}`}>
                              {selectedDeliveryId === item.id && <div className="w-2 h-2 rounded-full bg-primary" />}
                            </div>
                            <div>
                              <p className="font-bold text-white">{item.tier} Deployment</p>
                              <p className="text-xs text-muted-foreground">ETA: {item.eta}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-code text-sm text-accent">{item.cost}</p>
                            <p className="text-[10px] text-muted-foreground">Confidence: {item.confidence}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-8">
                    <div className="flex items-center gap-4 mb-4">
                      <CreditCard className="w-8 h-8 text-accent" />
                      <h2 className="text-2xl font-headline text-white">Payment Orchestration</h2>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {PAYMENT_METHODS.map((method) => (
                        <div 
                          key={method.id}
                          onClick={() => setSelectedPaymentId(method.id)}
                          className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-4 ${selectedPaymentId === method.id ? 'border-primary bg-primary/5' : 'border-white/5 hover:border-white/10 bg-white/5'}`}
                        >
                          <div className={`p-3 rounded-xl bg-white/5 ${method.color}`}>
                            <method.icon className="w-6 h-6" />
                          </div>
                          <div>
                            <p className="font-bold text-white text-sm">{method.name}</p>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{method.provider}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <AnimatePresence mode="wait">
                      {selectedPaymentId === 'stripe' && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="p-6 rounded-2xl bg-white/5 border border-white/10"
                        >
                          <div className="flex justify-between items-center mb-6">
                            <span className="text-xs font-bold text-muted-foreground tracking-widest uppercase">Secure Transaction Tunnel</span>
                            <div className="flex gap-2">
                              <Zap className="w-4 h-4 text-accent fill-accent" />
                              <Lock className="w-4 h-4 text-muted-foreground" />
                            </div>
                          </div>
                          <div className="space-y-4">
                            <Input className="glass border-white/10 h-12 text-white font-code" placeholder="Card Number" />
                            <div className="grid grid-cols-2 gap-4">
                              <Input className="glass border-white/10 h-12 text-white" placeholder="MM / YY" />
                              <Input className="glass border-white/10 h-12 text-white" placeholder="CVC" />
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {selectedPaymentId !== 'stripe' && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-12 rounded-2xl bg-white/5 border border-white/10 border-dashed flex flex-col items-center justify-center text-center"
                        >
                          <div className="p-4 rounded-full bg-primary/10 mb-4">
                            <Building2 className="w-8 h-8 text-primary" />
                          </div>
                          <p className="text-white font-headline mb-2">Redirecting to {PAYMENT_METHODS.find(m => m.id === selectedPaymentId)?.name}</p>
                          <p className="text-xs text-muted-foreground max-w-xs">You will be securely redirected to complete your enterprise transaction via the {selectedPaymentId} protocol.</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                <div className="mt-12 flex items-center justify-between">
                  <Button variant="ghost" onClick={prevStep} disabled={currentStep === 0 || isProcessing} className="text-muted-foreground hover:text-white">
                    <ChevronLeft className="w-4 h-4 mr-2" /> Back
                  </Button>
                  <Button 
                    onClick={nextStep} 
                    disabled={isProcessing}
                    className="bg-primary hover:bg-primary/80 text-white rounded-xl h-12 px-8 font-bold min-w-[180px]"
                  >
                    {isProcessing ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing...
                      </div>
                    ) : (
                      <>
                        {currentStep === STEPS.length - 1 ? 'Execute Transaction' : 'Proceed to Step ' + (currentStep + 2)}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Sidebar Summary */}
          <aside className="lg:w-96 space-y-6">
            <div className="glass-morphism border-white/5 rounded-3xl p-8 sticky top-32">
              <h3 className="font-headline text-xl text-white mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {cartItems.length === 0 ? (
                  <p className="text-sm text-muted-foreground italic text-center py-8">Your cart is currently empty.</p>
                ) : (
                  cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between items-start group">
                      <div className="flex-1 min-w-0 pr-2">
                        <p className="text-sm font-bold text-white truncate">{item.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm font-code text-muted-foreground flex-shrink-0">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <Separator className="bg-white/10 mb-6" />

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-white">${total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Logistics ({selectedDelivery.tier})</span>
                  <span className="text-white">{selectedDelivery.price === 0 ? 'Included' : `$${selectedDelivery.price.toLocaleString()}`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="text-white">$0.00</span>
                </div>
                <Separator className="bg-white/10" />
                <div className="flex justify-between text-lg font-headline pt-2">
                  <span className="text-white">Total</span>
                  <span className="text-primary">${(total + selectedDelivery.price).toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3 p-4 rounded-xl bg-accent/5 border border-accent/20">
                <ShieldCheck className="w-5 h-5 text-accent" />
                <p className="text-[10px] text-accent font-bold uppercase tracking-widest leading-none">
                  Encrypted via Nexus Trust Layer
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
