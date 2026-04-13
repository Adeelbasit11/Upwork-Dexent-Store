import api from "./api";
import type { OrderData } from "./orderService";

export interface DashboardData {
  totalUsers: number;
  totalOrders: number;
  totalProducts: number;
  totalCategories: number;
  totalRevenue: number;
  pendingRevenue: number;
  ordersByStatus: { _id: string; count: number }[];
  ordersByPayment: { _id: string; count: number }[];
  revenueChart: { date: string; revenue: number; orders: number }[];
  weeklyOrders: { date: string; day: string; total: number; delivered: number; pending: number; cancelled: number }[];
  categoryBreakdown: { _id: string; count: number }[];
  categoryRevenue: { _id: string; revenue: number; sold: number }[];
  topProducts: { _id: string; name: string; image?: string; totalSold: number; totalRevenue: number }[];
  lowStockProducts: { _id: string; name: string; stock: number; image?: string; images?: string[]; category: string }[];
  recentOrders: OrderData[];
  newUsersThisMonth: number;
  ordersThisMonth: number;
  revenueThisMonth: number;
}

export interface AdminUserData {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
  createdAt: string;
}

export const adminService = {
  getDashboard: async (): Promise<DashboardData> => {
    const res = await api.get("/admin/dashboard");
    return res.data.data;
  },

  getUsers: async (): Promise<AdminUserData[]> => {
    const res = await api.get("/admin/users");
    return res.data.data;
  },

  deleteUser: async (id: string): Promise<void> => {
    await api.delete(`/admin/users/${id}`);
  },

  getAllOrders: async (): Promise<OrderData[]> => {
    const res = await api.get("/admin/orders");
    return res.data.data;
  },

  updateOrderStatus: async (id: string, data: { orderStatus?: string; paymentStatus?: string }): Promise<OrderData> => {
    const res = await api.put(`/admin/orders/${id}`, data);
    return res.data.data;
  },
};
