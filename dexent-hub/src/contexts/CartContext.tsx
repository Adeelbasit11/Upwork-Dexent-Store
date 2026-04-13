import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import type { Product, CartItem } from "@/data/products";
import { cartService } from "@/services/cartService";
import { authService } from "@/services/authService";

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity?: number, color?: string) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  syncCart: () => Promise<void>;
  total: number;
  itemCount: number;
  cartLoading: boolean;
}

const GUEST_CART_KEY = "dexent_guest_cart";

const getGuestCart = (): CartItem[] => {
  try { return JSON.parse(localStorage.getItem(GUEST_CART_KEY) || "[]"); } catch { return []; }
};
const saveGuestCart = (items: CartItem[]) => {
  localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(getGuestCart);
  const [cartLoading, setCartLoading] = useState(false);
  const isLoggedIn = authService.isLoggedIn();

  // Map backend cart data → frontend CartItem[]
  const mapBackendItems = (backendItems: any[]): CartItem[] =>
    backendItems
      .filter((i: any) => i.product)
      .map((i: any) => ({
        id: i.product._id,
        _backendItemId: i._id,
        name: i.product.name,
        price: i.price,
        originalPrice: i.product.originalPrice,
        image: i.product.image || i.product.images?.[0] || "",
        images: i.product.images || [],
        rating: 0,
        reviews: 0,
        category: i.product.category || "",
        brand: i.product.brand || "",
        description: "",
        features: [],
        inStock: i.product.stock > 0,
        stockCount: i.product.stock,
        sku: "",
        quantity: i.quantity,
      }));

  // Fetch backend cart for logged-in users
  const syncCart = useCallback(async () => {
    if (!authService.isLoggedIn()) return;
    setCartLoading(true);
    try {
      // Push any guest items to backend first
      const guest = getGuestCart();
      if (guest.length > 0) {
        for (const g of guest) {
          try { await cartService.addToCart(g.id, g.quantity); } catch { /* skip if product gone */ }
        }
        localStorage.removeItem(GUEST_CART_KEY);
      }
      const cart = await cartService.getCart();
      setItems(mapBackendItems(cart.items));
    } catch {
      // Fallback to guest cart on error
    } finally {
      setCartLoading(false);
    }
  }, []);

  // On mount, sync if logged in
  useEffect(() => {
    if (isLoggedIn) { syncCart(); }
  }, [isLoggedIn, syncCart]);

  // Persist guest cart changes to localStorage
  useEffect(() => {
    if (!authService.isLoggedIn()) { saveGuestCart(items); }
  }, [items]);

  const addItem = async (product: Product, quantity = 1, color?: string) => {
    if (authService.isLoggedIn()) {
      try {
        const cart = await cartService.addToCart(product.id, quantity);
        setItems(mapBackendItems(cart.items));
      } catch { /* silent */ }
    } else {
      setItems(prev => {
        const existing = prev.find(i => i.id === product.id && i.selectedColor === color);
        if (existing) {
          return prev.map(i => i.id === product.id && i.selectedColor === color ? { ...i, quantity: i.quantity + quantity } : i);
        }
        return [...prev, { ...product, quantity, selectedColor: color }];
      });
    }
  };

  const removeItem = async (id: string) => {
    if (authService.isLoggedIn()) {
      const item = items.find(i => i.id === id);
      const backendId = (item as any)?._backendItemId;
      if (backendId) {
        try {
          const cart = await cartService.removeCartItem(backendId);
          setItems(mapBackendItems(cart.items));
          return;
        } catch { /* fallback */ }
      }
    }
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const updateQuantity = async (id: string, quantity: number) => {
    if (quantity < 1) return removeItem(id);
    if (authService.isLoggedIn()) {
      const item = items.find(i => i.id === id);
      const backendId = (item as any)?._backendItemId;
      if (backendId) {
        try {
          const cart = await cartService.updateCartItem(backendId, quantity);
          setItems(mapBackendItems(cart.items));
          return;
        } catch { /* fallback */ }
      }
    }
    setItems(prev => prev.map(i => i.id === id ? { ...i, quantity } : i));
  };

  const clearCart = async () => {
    if (authService.isLoggedIn()) {
      try { await cartService.clearCart(); } catch { /* silent */ }
    }
    setItems([]);
    localStorage.removeItem(GUEST_CART_KEY);
  };

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, syncCart, total, itemCount, cartLoading }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
