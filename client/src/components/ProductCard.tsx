import { Link } from "wouter";
import { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group relative flex flex-col h-full">
      <Link href={`/product/${product.id}`} className="block">
        <div className="aspect-[4/3] w-full overflow-hidden bg-white rounded-lg mb-3 shadow-sm border border-border/50 relative">
          {product.discount && (
            <Badge className="absolute top-2 left-2 z-10 bg-destructive text-white font-bold tracking-wide">
              {product.discount}
            </Badge>
          )}
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </Link>
      
      <div className="flex flex-col flex-grow">
        <div className="mb-2">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {product.category}
          </span>
        </div>
        
        <h3 className="font-medium text-foreground text-lg leading-tight mb-2">
          <Link href={`/product/${product.id}`} className="hover:underline">
            {product.name}
          </Link>
        </h3>
        
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex flex-col">
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-muted-foreground line-through decoration-destructive/50">
                ₹{product.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="font-semibold text-lg">₹{product.price.toFixed(2)}</span>
          </div>
          
          <Button 
            size="icon" 
            variant="secondary" 
            className="rounded-full h-10 w-10 opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-sm"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            data-testid={`button-add-cart-${product.id}`}
          >
            <Plus className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
