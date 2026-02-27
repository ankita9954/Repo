import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const CATEGORIES = ["All", "Gift Cards", "Subscriptions", "Gaming", "Fashion", "Electronics"];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory || (activeCategory === "Gaming" && p.category === "Entertainment"));

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative bg-black text-white py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900 via-gray-900 to-black"></div>
        
        <div className="container mx-auto relative z-10 text-center space-y-6">
          <h1 className="text-3xl md:text-5xl font-serif font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            BuyGiftCardWithCrypto
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            Buy digital gift cards and vouchers instantly with cryptocurrency. Secure, fast, and hassle-free.
          </p>
          <div className="pt-4 flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-white text-black hover:bg-gray-100 font-medium h-12 rounded-full px-8">
              Explore Deals
            </Button>
             <Button size="lg" variant="outline" className="text-white border-white/20 hover:bg-white/10 h-12 rounded-full px-8">
              How it Works
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="container mx-auto px-4 py-8 sticky top-16 bg-background/95 backdrop-blur z-40 border-b mb-8 overflow-x-auto">
        <div className="flex gap-2 min-w-max pb-2 md:pb-0 md:justify-center">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "default" : "ghost"}
              onClick={() => setActiveCategory(cat)}
              className="rounded-full px-6"
            >
              {cat}
            </Button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 pb-24">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-serif font-bold text-foreground">Trending Now</h2>
            <p className="mt-1 text-muted-foreground">Best-selling vouchers and cards this week.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trust Banner */}
      <section className="bg-secondary/50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4 p-6 bg-background rounded-xl shadow-sm border">
              <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold">Instant Delivery</h3>
              <p className="text-muted-foreground text-sm">Get your codes delivered to your email/SMS instantly after payment.</p>
            </div>
            <div className="space-y-4 p-6 bg-background rounded-xl shadow-sm border">
              <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                 <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold">100% Genuine</h3>
              <p className="text-muted-foreground text-sm">Official partner with all brands listed on our platform.</p>
            </div>
            <div className="space-y-4 p-6 bg-background rounded-xl shadow-sm border">
              <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                 <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold">Secure Payments</h3>
              <p className="text-muted-foreground text-sm">Your payment information is encrypted and safe with us.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
