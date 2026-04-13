import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, Package, ShoppingCart, Users, DollarSign, Loader2, AlertTriangle, ArrowUpRight, ArrowDownRight, BarChart3, CalendarDays } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import AdminLayout from "@/components/AdminLayout";
import { adminService, type DashboardData } from "@/services/adminService";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

const COLORS = ["#6366f1", "#06b6d4", "#f59e0b", "#ef4444", "#10b981", "#8b5cf6", "#ec4899", "#14b8a6"];
const statusBg: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-indigo-100 text-indigo-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  paid: "bg-green-100 text-green-700",
  failed: "bg-red-100 text-red-700",
  refunded: "bg-orange-100 text-orange-700",
};

const AdminDashboard = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getDashboard().then(setData).catch(() => setData(null)).finally(() => setLoading(false));
  }, []);

  if (loading) return <AdminLayout><div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div></AdminLayout>;
  if (!data) return <AdminLayout><div className="flex justify-center py-20 text-muted-foreground">Failed to load dashboard</div></AdminLayout>;

  const kpis = [
    { label: "Total Revenue", value: `PKR ${data.totalRevenue.toLocaleString()}`, sub: `PKR ${data.pendingRevenue.toLocaleString()} pending`, icon: DollarSign, iconBg: "bg-green-500/10", iconColor: "text-green-600" },
    { label: "Total Orders", value: data.totalOrders, sub: `${data.ordersThisMonth} this month`, icon: ShoppingCart, iconBg: "bg-blue-500/10", iconColor: "text-blue-600" },
    { label: "Total Products", value: data.totalProducts, sub: `${data.totalCategories} categories`, icon: Package, iconBg: "bg-purple-500/10", iconColor: "text-purple-600" },
    { label: "Customers", value: data.totalUsers, sub: `${data.newUsersThisMonth} new this month`, icon: Users, iconBg: "bg-cyan-500/10", iconColor: "text-cyan-600" },
  ];

  const orderStatusData = data.ordersByStatus.map(s => ({ name: s._id, value: s.count }));
  const paymentStatusData = data.ordersByPayment.map(s => ({ name: s._id, value: s.count }));
  const categoryData = data.categoryBreakdown.map((c, i) => ({ name: c._id?.replace(/-/g, " ") || "Other", value: c.count, fill: COLORS[i % COLORS.length] }));

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-heading font-bold">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Welcome back — here's what's happening with your store</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-lg">
            <CalendarDays className="h-3.5 w-3.5" />
            {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map(k => (
            <Card key={k.label} className="relative overflow-hidden">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground">{k.label}</p>
                    <p className="text-2xl font-heading font-bold tracking-tight">{k.value}</p>
                    <p className="text-[11px] text-muted-foreground">{k.sub}</p>
                  </div>
                  <div className={`p-2.5 rounded-xl ${k.iconBg}`}>
                    <k.icon className={`h-5 w-5 ${k.iconColor}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Revenue Area Chart + Weekly Orders Bar Chart */}
        <div className="grid lg:grid-cols-3 gap-4">
          <Card className="lg:col-span-2">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-heading">Revenue Overview</CardTitle>
                <span className="text-xs text-muted-foreground">Last 30 days</span>
              </div>
              <p className="text-2xl font-heading font-bold mt-1">PKR {data.revenueThisMonth.toLocaleString()} <span className="text-sm font-normal text-muted-foreground">this month</span></p>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data.revenueChart} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis dataKey="date" tick={{ fontSize: 10 }} tickFormatter={(v: string) => v.slice(5)} stroke="hsl(var(--muted-foreground))" />
                    <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(v: number) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: 12 }}
                      formatter={(value: number) => [`PKR ${value.toLocaleString()}`, "Revenue"]}
                      labelFormatter={(label: string) => new Date(label).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} fill="url(#revGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-heading">Weekly Orders</CardTitle>
              <p className="text-xs text-muted-foreground">Last 7 days breakdown</p>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.weeklyOrders} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                    <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" allowDecimals={false} />
                    <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: 12 }} />
                    <Bar dataKey="delivered" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} name="Delivered" />
                    <Bar dataKey="pending" stackId="a" fill="#f59e0b" radius={[0, 0, 0, 0]} name="In Progress" />
                    <Bar dataKey="cancelled" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} name="Cancelled" />
                    <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Status Pie + Payment Pie + Category Pie */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-0"><CardTitle className="text-base font-heading">Order Status</CardTitle></CardHeader>
            <CardContent>
              <div className="h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={orderStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3} label={({ name, value }: { name: string; value: number }) => `${name} (${value})`} labelLine={false}>
                      {orderStatusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-0"><CardTitle className="text-base font-heading">Payment Status</CardTitle></CardHeader>
            <CardContent>
              <div className="h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={paymentStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3} label={({ name, value }: { name: string; value: number }) => `${name} (${value})`} labelLine={false}>
                      {paymentStatusData.map((_, i) => <Cell key={i} fill={COLORS[(i + 3) % COLORS.length]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-0"><CardTitle className="text-base font-heading">Products by Category</CardTitle></CardHeader>
            <CardContent>
              <div className="h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={categoryData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }: { name: string; value: number }) => `${name} (${value})`} labelLine={false}>
                      {categoryData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Products + Low Stock Alerts */}
        <div className="grid lg:grid-cols-2 gap-4">
          <Card>
            <CardHeader><CardTitle className="text-base font-heading flex items-center gap-2"><BarChart3 className="h-4 w-4 text-primary" /> Top Products</CardTitle></CardHeader>
            <CardContent>
              {data.topProducts.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4 text-center">No sales data yet</p>
              ) : (
                <div className="space-y-4">
                  {data.topProducts.map((p, i) => (
                    <div key={p._id} className="flex items-center gap-3">
                      <span className="text-xs font-bold text-muted-foreground w-5">{i + 1}</span>
                      {p.image ? (
                        <img src={p.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center"><Package className="h-4 w-4 text-muted-foreground" /></div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.totalSold} sold</p>
                      </div>
                      <span className="text-sm font-heading font-bold">PKR {p.totalRevenue.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base font-heading flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-amber-500" /> Low Stock Alerts</CardTitle></CardHeader>
            <CardContent>
              {data.lowStockProducts.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4 text-center">All products are well stocked</p>
              ) : (
                <div className="space-y-3">
                  {data.lowStockProducts.map(p => (
                    <div key={p._id} className="flex items-center gap-3 p-3 rounded-lg bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20">
                      {(p.image || p.images?.[0]) ? (
                        <img src={p.image || p.images?.[0]} alt="" className="w-10 h-10 rounded-lg object-cover" />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center"><Package className="h-4 w-4 text-muted-foreground" /></div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{p.name}</p>
                        <p className="text-xs text-muted-foreground capitalize">{p.category?.replace(/-/g, " ")}</p>
                      </div>
                      <span className={`text-sm font-bold ${p.stock === 0 ? "text-red-600" : "text-amber-600"}`}>
                        {p.stock === 0 ? "Out of Stock" : `${p.stock} left`}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Orders Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-heading">Recent Orders</CardTitle>
              <span className="text-xs text-muted-foreground">Latest 10</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-border text-left">
                  <th className="pb-3 text-muted-foreground font-medium">Order ID</th>
                  <th className="pb-3 text-muted-foreground font-medium">Customer</th>
                  <th className="pb-3 text-muted-foreground font-medium">Date</th>
                  <th className="pb-3 text-muted-foreground font-medium">Total</th>
                  <th className="pb-3 text-muted-foreground font-medium">Payment</th>
                  <th className="pb-3 text-muted-foreground font-medium">Status</th>
                </tr></thead>
                <tbody>
                  {data.recentOrders.map(o => (
                    <tr key={o._id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="py-3 font-mono text-xs font-medium">#{o._id.slice(-8).toUpperCase()}</td>
                      <td className="py-3 text-sm">{typeof o.user === "object" ? o.user.name : "N/A"}</td>
                      <td className="py-3 text-xs text-muted-foreground">{new Date(o.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</td>
                      <td className="py-3 font-heading font-bold">PKR {o.totalPrice.toLocaleString()}</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium capitalize ${statusBg[o.paymentStatus] || "bg-muted text-muted-foreground"}`}>
                          {o.paymentStatus}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium capitalize ${statusBg[o.orderStatus] || "bg-muted text-muted-foreground"}`}>
                          {o.orderStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {data.recentOrders.length === 0 && (
                    <tr><td colSpan={6} className="py-8 text-center text-muted-foreground">No orders yet</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
