import type { Cents } from "../lib/money";

export interface CartItem {
  sku: string;
  name: string;
  unitPrice: Cents;
  quantity: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
}

export function addItem(cart: Cart, item: CartItem): Cart {
  const existing = cart.items.find((i) => i.sku === item.sku);
  if (existing) {
    return {
      ...cart,
      items: cart.items.map((i) =>
        i.sku === item.sku ? { ...i, quantity: i.quantity + item.quantity } : i,
      ),
    };
  }
  return { ...cart, items: [...cart.items, item] };
}

export function removeItem(cart: Cart, sku: string): Cart {
  return { ...cart, items: cart.items.filter((i) => i.sku !== sku) };
}

export function subtotal(cart: Cart): Cents {
  return cart.items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
}
