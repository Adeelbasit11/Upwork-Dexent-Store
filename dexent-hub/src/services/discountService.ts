import api from "./api";

export interface DiscountData {
  _id: string;
  code: string;
  type: "percentage" | "fixed";
  value: number;
  minOrder: number;
  usageLimit: number;
  used: number;
  active: boolean;
  expiry: string;
  isExpired: boolean;
  createdAt: string;
}

export interface ValidateCouponResult {
  code: string;
  type: string;
  value: number;
  discountAmount: number;
  minOrder: number;
}

export const discountService = {
  getDiscounts: async (): Promise<DiscountData[]> => {
    const res = await api.get("/discounts");
    return res.data.data;
  },

  createDiscount: async (data: {
    code: string;
    type: string;
    value: number;
    minOrder?: number;
    usageLimit?: number;
    expiry: string;
  }): Promise<DiscountData> => {
    const res = await api.post("/discounts", data);
    return res.data.data;
  },

  updateDiscount: async (id: string, data: Partial<DiscountData>): Promise<DiscountData> => {
    const res = await api.put(`/discounts/${id}`, data);
    return res.data.data;
  },

  deleteDiscount: async (id: string): Promise<void> => {
    await api.delete(`/discounts/${id}`);
  },

  validateCoupon: async (code: string, orderTotal: number): Promise<ValidateCouponResult> => {
    const res = await api.post("/discounts/validate", { code, orderTotal });
    return res.data.data;
  },
};
