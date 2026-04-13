import api from "./api";

export interface CartProductData {
  _id: string;
  name: string;
  images?: string[];
  image?: string;
  stock: number;
  price: number;
  originalPrice?: number;
  category?: string;
  brand?: string;
}

export interface CartItemData {
  _id: string;
  product: CartProductData;
  quantity: number;
  price: number;
}

export interface CartData {
  _id: string;
  user: string;
  items: CartItemData[];
  totalPrice: number;
}

export const cartService = {
  getCart: async (): Promise<CartData> => {
    const res = await api.get("/cart");
    return res.data.data;
  },

  addToCart: async (productId: string, quantity: number = 1): Promise<CartData> => {
    const res = await api.post("/cart", { productId, quantity });
    return res.data.data;
  },

  updateCartItem: async (itemId: string, quantity: number): Promise<CartData> => {
    const res = await api.put(`/cart/${itemId}`, { quantity });
    return res.data.data;
  },

  removeCartItem: async (itemId: string): Promise<CartData> => {
    const res = await api.delete(`/cart/${itemId}`);
    return res.data.data;
  },

  clearCart: async (): Promise<CartData> => {
    const res = await api.delete("/cart");
    return res.data.data;
  },
};
