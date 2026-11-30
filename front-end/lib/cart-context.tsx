'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { CoffeeProduct, COFFEE_PRODUCTS } from './mock-data';

export interface CartItem {
  product: CoffeeProduct;
  weight: string; // '250g' | '500g' | '1kg' | '5kg' | '60kg Sack'
  quantity: number;
  unitPrice: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: CoffeeProduct, weight?: string, quantity?: number) => void;
  updateQuantity: (productId: string, weight: string, delta: number) => void;
  removeItem: (productId: string, weight: string) => void;
  clearCart: () => void;
  subtotal: number;
  itemCount: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  freeShippingThreshold: number;
  shippingCost: number;
  discount: number;
  appliedPromo: string;
  applyPromo: (code: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState('');
  const [discount, setDiscount] = useState(0);

  const freeShippingThreshold = 500000; // Rp 500.000 for free shipping

  // Initialize with initial sample cart item or from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('mafioso_cart');
      if (saved) {
        setItems(JSON.parse(saved));
      } else {
        // Sample default cart for demo
        const defaultProduct = COFFEE_PRODUCTS[0];
        setItems([
          {
            product: defaultProduct,
            weight: '1kg',
            quantity: 2,
            unitPrice: defaultProduct.price,
          }
        ]);
      }
    } catch (e) {
      console.error('Error reading cart from localStorage', e);
    }
  }, []);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('mafioso_cart', JSON.stringify(items));
    } catch (e) {
      console.error('Error saving cart to localStorage', e);
    }
  }, [items]);

  const getWeightMultiplier = (weight: string) => {
    switch (weight) {
      case '250g': return 0.32;
      case '500g': return 0.58;
      case '1kg': return 1.0;
      case '5kg': return 4.75;
      case '60kg Sack': return 54.0;
      default: return 1.0;
    }
  };

  const addItem = (product: CoffeeProduct, weight = '1kg', quantity = 1) => {
    const multiplier = getWeightMultiplier(weight);
    const unitPrice = Math.round(product.price * multiplier);

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.weight === weight
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, weight, quantity, unitPrice }];
      }
    });

    setIsDrawerOpen(true);
  };

  const updateQuantity = (productId: string, weight: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.weight === weight) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeItem = (productId: string, weight: string) => {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.weight === weight)
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedPromo('');
    setDiscount(0);
  };

  const applyPromo = (code: string) => {
    if (code.toUpperCase() === 'OMERTA10') {
      setAppliedPromo('OMERTA10');
      setDiscount(0.1); // 10% off
      return true;
    }
    if (code.toUpperCase() === 'MAFIA50') {
      setAppliedPromo('MAFIA50');
      setDiscount(50000); // 50k flat off
      return true;
    }
    return false;
  };

  const subtotal = items.reduce(
    (acc, item) => acc + item.unitPrice * item.quantity,
    0
  );

  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const shippingCost = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 35000;

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        subtotal,
        itemCount,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        freeShippingThreshold,
        shippingCost,
        discount,
        appliedPromo,
        applyPromo,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
