import { useState } from "react";
import { useRoute, Link } from "wouter";
import { products, PriceVariant } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { ArrowLeft, Zap, ShieldCheck, Download, Check } from "lucide-react";
import NotFound from "@/pages/not-found";
import { Badge } from "@/components/ui/badge";

export default function ProductDetails() {
  const [, params] = useRoute("/product/:id");
  const { addToCart } = useCart();
  
  const id = params ? parseInt(params.id) : 0;
  const product = products.find((p) => p.id === id);
  
  const [selectedVariant, setSelectedVariant] = useState<PriceVariant | undefined>(
    product?.variants?.[0]
  );

  if (!product) return <NotFound />;

  const currentPrice = selectedVariant?.price ?? product.price;
  const currentOriginalPrice = selectedVariant?.originalPrice ?? product.originalPrice;
  const currentDiscount = selectedVariant?.discount ?? product.discount;

  const handleAddToCart = () => {
    addToCart(product, selectedVariant);
  };

  return (
    <div className="container mx-auto px-4 py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to store
      </Link>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
        {/* Product Image */}
        <div className="aspect-[4/3] relative bg-white rounded-lg overflow-hidden border p-12 flex items-center justify-center">
           {currentDiscount && (
              <Badge className="absolute top-4 left-4 z-10 bg-destructive text-white font-bold text-lg px-3 py-1">
                {currentDiscount}
              </Badge>
            )}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain object-center max-h-[400px]"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center">
          <div className="mb-6">
            <h2 className="text-sm font-medium tracking-wide text-muted-foreground uppercase mb-2">
              {product.category}
            </h2>
            <h1 className="text-3xl md:text-4xl font-serif text-foreground mb-4 font-bold">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-4 mb-4">
              <p className="text-3xl font-light text-foreground">
                ₹{currentPrice.toFixed(2)}
              </p>
              {currentOriginalPrice && currentOriginalPrice > currentPrice && (
                <p className="text-xl text-muted-foreground line-through">
                  ₹{currentOriginalPrice.toFixed(2)}
                </p>
              )}
            </div>
          </div>

          {/* Price Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="mb-8">
              <h3 className="text-sm font-medium text-foreground mb-3">Select Amount</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedVariant(variant)}
                    data-testid={`variant-${variant.id}`}
                    className={`relative p-4 rounded-lg border-2 transition-all text-left ${
                      selectedVariant?.id === variant.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {selectedVariant?.id === variant.id && (
                      <div className="absolute top-2 right-2">
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                    )}
                    {variant.discount && (
                      <span className="text-xs font-semibold text-destructive mb-1 block">
                        {variant.discount}
                      </span>
                    )}
                    <div className="font-medium text-foreground">{variant.label}</div>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-lg font-semibold">₹{variant.price.toFixed(2)}</span>
                      {variant.originalPrice > variant.price && (
                        <span className="text-xs text-muted-foreground line-through">
                          ₹{variant.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="prose prose-stone text-muted-foreground mb-8 text-lg">
            <p>{product.description}</p>
          </div>

          <div className="space-y-4 mb-8">
            <Button 
              size="lg" 
              className="w-full h-14 text-lg font-medium rounded-md shadow-md hover:shadow-lg transition-all"
              onClick={handleAddToCart}
              data-testid="button-add-to-cart"
            >
              Add to Cart — ₹{currentPrice.toFixed(2)}
            </Button>
            <p className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1">
              <Zap className="h-3 w-3" /> Instant Digital Delivery via Email/SMS
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 pt-8 border-t">
            <div className="flex items-start space-x-3">
              <Download className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <h4 className="font-medium text-sm">Instant Delivery</h4>
                <p className="text-xs text-muted-foreground mt-1">Receive your code immediately after payment.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <ShieldCheck className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <h4 className="font-medium text-sm">100% Secure Payment</h4>
                <p className="text-xs text-muted-foreground mt-1">Trusted by millions of gamers and shoppers.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
