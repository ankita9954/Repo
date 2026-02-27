import React, { createContext, useContext, useState } from "react";
import { Product, PriceVariant } from "./products";
import { useToast } from "@/hooks/use-toast";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  quantity: number;
  variantId?: string;
  variantLabel?: string;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, variant?: PriceVariant) => void;
  removeFromCart: (id: number, variantId?: string) => void;
  updateQuantity: (id: number, quantity: number, variantId?: string) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const getItemKey = (id: number, variantId?: string) => 
    variantId ? `${id}-${variantId}` : `${id}`;

  const addToCart = (product: Product, variant?: PriceVariant) => {
    const itemPrice = variant?.price ?? product.price;
    const itemOriginalPrice = variant?.originalPrice ?? product.originalPrice;
    const variantId = variant?.id;
    const variantLabel = variant?.label;

    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.id === product.id && item.variantId === variantId
      );
      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id && item.variantId === variantId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...currentItems,
        {
          id: product.id,
          name: product.name,
          price: itemPrice,
          originalPrice: itemOriginalPrice,
          image: product.image,
          category: product.category,
          quantity: 1,
          variantId,
          variantLabel,
        },
      ];
    });
    setIsOpen(true);
    const displayName = variantLabel ? `${product.name} (${variantLabel})` : product.name;
    toast({
      title: "Added to cart",
      description: `${displayName} is now in your cart.`,
    });
  };

  const removeFromCart = (id: number, variantId?: string) => {
    setItems((currentItems) =>
      currentItems.filter(
        (item) => !(item.id === id && item.variantId === variantId)
      )
    );
  };

  const updateQuantity = (id: number, quantity: number, variantId?: string) => {
    if (quantity < 1) return;
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id && item.variantId === variantId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const cartTotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const cartCount = items.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
