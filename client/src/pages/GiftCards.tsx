import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { Link } from "wouter";
import { ArrowLeft, Gift } from "lucide-react";

export default function GiftCards() {
  const giftCardProducts = products.filter(p => p.category === "Gift Cards");

  return (
    <div className="container mx-auto px-4 py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to shop
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
          <Gift className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-serif font-bold">Gift Cards</h1>
          <p className="text-muted-foreground">Digital gift cards for shopping, payments, and more</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {giftCardProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
