import api from "./api";

export interface CategoryData {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  count?: number;
  createdAt: string;
}

export const categoryService = {
  getCategories: async (): Promise<CategoryData[]> => {
    const res = await api.get("/categories");
    return res.data.data;
  },

  getCategoryById: async (id: string): Promise<CategoryData> => {
    const res = await api.get(`/categories/${id}`);
    return res.data.data;
  },

  createCategory: async (data: { name: string; slug?: string; description?: string; image?: string }): Promise<CategoryData> => {
    const res = await api.post("/categories", data);
    return res.data.data;
  },

  updateCategory: async (id: string, data: Partial<CategoryData>): Promise<CategoryData> => {
    const res = await api.put(`/categories/${id}`, data);
    return res.data.data;
  },

  deleteCategory: async (id: string): Promise<void> => {
    await api.delete(`/categories/${id}`);
  },
};
