import api from "./api";

export interface OrderItemData {
  product: string;
  name: string;
  quantity: number;
  price: number;
  image?: string;
}

export interface ShippingAddress {
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface OrderData {
  _id: string;
  user: { _id: string; name: string; email: string } | string;
  orderItems: OrderItemData[];
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  totalPrice: number;
  paidAt?: string;
  deliveredAt?: string;
  createdAt: string;
}

export interface CreateOrderData {
  orderItems: OrderItemData[];
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  totalPrice: number;
}

export const orderService = {
  createOrder: async (data: CreateOrderData): Promise<OrderData> => {
    const res = await api.post("/orders", data);
    return res.data.data;
  },

  getMyOrders: async (): Promise<OrderData[]> => {
    const res = await api.get("/orders/my");
    return res.data.data;
  },

  getOrderById: async (id: string): Promise<OrderData> => {
    const res = await api.get(`/orders/${id}`);
    return res.data.data;
  },

  updatePaymentStatus: async (id: string, paymentResult: object): Promise<OrderData> => {
    const res = await api.put(`/orders/${id}/pay`, paymentResult);
    return res.data.data;
  },
};
