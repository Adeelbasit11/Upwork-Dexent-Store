import { Search, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AdminLayout from "@/components/AdminLayout";
import { adminService } from "@/services/adminService";
import type { OrderData } from "@/services/orderService";
import { toast } from "sonner";

const statusBg: Record<string, string> = { processing: "bg-accent/20 text-accent-foreground", shipped: "bg-primary/20 text-primary", delivered: "bg-green-100 text-green-700", cancelled: "bg-destructive/20 text-destructive" };

const AdminOrders = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [orders, setOrders] = useState<OrderData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await adminService.getAllOrders();
        setOrders(data);
      } catch {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      const updated = await adminService.updateOrderStatus(orderId, { orderStatus: newStatus });
      setOrders(prev => prev.map(o => o._id === orderId ? { ...o, orderStatus: updated.orderStatus } : o));
      toast.success("Order status updated");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update status");
    }
  };

  const filtered = orders.filter(o => {
    const customerName = typeof o.user === "object" ? o.user.name : "";
    const customerEmail = typeof o.user === "object" ? o.user.email : "";
    const matchSearch = o._id.toLowerCase().includes(search.toLowerCase()) || customerName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || o.orderStatus === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-heading font-bold">Orders ({orders.length})</h1>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search orders..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="shipped">Shipped</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Card>
          <CardContent className="p-0">
            {loading ? (
              <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-border text-left">
                    <th className="p-4 text-muted-foreground font-medium">Order ID</th>
                    <th className="p-4 text-muted-foreground font-medium">Customer</th>
                    <th className="p-4 text-muted-foreground font-medium hidden md:table-cell">Date</th>
                    <th className="p-4 text-muted-foreground font-medium">Total</th>
                    <th className="p-4 text-muted-foreground font-medium">Status</th>
                    <th className="p-4 text-muted-foreground font-medium">Actions</th>
                  </tr></thead>
                  <tbody>
                    {filtered.map(o => (
                      <tr key={o._id} className="border-b border-border last:border-0 hover:bg-muted/50">
                        <td className="p-4 font-medium">#{o._id.slice(-8).toUpperCase()}</td>
                        <td className="p-4"><p>{typeof o.user === "object" ? o.user.name : "N/A"}</p><p className="text-xs text-muted-foreground">{typeof o.user === "object" ? o.user.email : ""}</p></td>
                        <td className="p-4 hidden md:table-cell text-muted-foreground">{new Date(o.createdAt).toLocaleDateString()}</td>
                        <td className="p-4 font-heading font-bold">PKR {o.totalPrice.toLocaleString()}</td>
                        <td className="p-4"><span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${statusBg[o.orderStatus] || "bg-muted text-muted-foreground"}`}>{o.orderStatus}</span></td>
                        <td className="p-4">
                          <Select value={o.orderStatus} onValueChange={(val) => handleStatusChange(o._id, val)}>
                            <SelectTrigger className="h-8 w-32 text-xs"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="processing">Processing</SelectItem>
                              <SelectItem value="shipped">Shipped</SelectItem>
                              <SelectItem value="delivered">Delivered</SelectItem>
                              <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminOrders;
