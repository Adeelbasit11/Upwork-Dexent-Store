import api from "./api";

export interface ProductFilters {
  keyword?: string;
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  page?: number;
  limit?: number;
}

export interface ProductData {
  _id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  brand: string;
  image: string;
  images: string[];
  stock: number;
  inStock: boolean;
  sku: string;
  badge?: string;
  features: string[];
  colors: string[];
  ratings: number;
  numReviews: number;
  reviews: ReviewData[];
  user: string;
  createdAt: string;
}

export interface ReviewData {
  _id: string;
  user: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ProductsResponse {
  success: boolean;
  count: number;
  page: number;
  pages: number;
  data: ProductData[];
}

export const productService = {
  getProducts: async (filters: ProductFilters = {}): Promise<ProductsResponse> => {
    const params = new URLSearchParams();
    if (filters.keyword) params.append("keyword", filters.keyword);
    if (filters.category) params.append("category", filters.category);
    if (filters.brand) params.append("brand", filters.brand);
    if (filters.minPrice !== undefined) params.append("minPrice", String(filters.minPrice));
    if (filters.maxPrice !== undefined) params.append("maxPrice", String(filters.maxPrice));
    if (filters.sort) params.append("sort", filters.sort);
    if (filters.page) params.append("page", String(filters.page));
    if (filters.limit) params.append("limit", String(filters.limit));

    const res = await api.get(`/products?${params.toString()}`);
    return res.data;
  },

  getProductById: async (id: string): Promise<ProductData> => {
    const res = await api.get(`/products/${id}`);
    return res.data.data;
  },

  createProduct: async (data: Partial<ProductData>): Promise<ProductData> => {
    const res = await api.post("/products", data);
    return res.data.data;
  },

  updateProduct: async (id: string, data: Partial<ProductData>): Promise<ProductData> => {
    const res = await api.put(`/products/${id}`, data);
    return res.data.data;
  },

  deleteProduct: async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
  },

  createReview: async (id: string, data: { rating: number; comment: string }): Promise<ProductData> => {
    const res = await api.post(`/products/${id}/reviews`, data);
    return res.data.data;
  },
};
