import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Package, Settings, LogOut, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Layout from "@/components/Layout";
import { useAuth } from "@/contexts/AuthContext";
import { orderService, type OrderData } from "@/services/orderService";
import { toast } from "sonner";

const statusColors: Record<string, string> = {
  processing: "bg-accent/20 text-accent-foreground",
  shipped: "bg-primary/20 text-primary",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-destructive/20 text-destructive",
};

const Profile = () => {
  const [tab, setTab] = useState<"orders" | "settings">("orders");
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<OrderData[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Settings form state
  const nameParts = user?.name?.split(" ") || [""];
  const [firstName, setFirstName] = useState(nameParts[0] || "");
  const [lastName, setLastName] = useState(nameParts.slice(1).join(" ") || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState(user?.address || "");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await orderService.getMyOrders();
        setOrders(data);
      } catch {
        setOrders([]);
      } finally {
        setOrdersLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      const name = lastName ? `${firstName} ${lastName}` : firstName;
      await updateProfile({ name, email, phone, address });
      toast.success("Profile updated successfully!");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const tabs = [
    { id: "orders" as const, label: "My Orders", icon: Package },
    { id: "settings" as const, label: "Settings", icon: Settings },
  ];

  return (
    <Layout>
      <div className="container py-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="space-y-2">
            <div className="bg-card rounded-xl border border-border p-5 mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-gradient-brand flex items-center justify-center text-primary-foreground font-bold text-lg">{user?.name?.charAt(0)?.toUpperCase() || "U"}</div>
                <div>
                  <p className="font-heading font-semibold">{user?.name || "User"}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </div>
              </div>
            </div>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${tab === t.id ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`}>
                <t.icon className="h-4 w-4" />{t.label}
              </button>
            ))}
            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors">
              <LogOut className="h-4 w-4" />Log Out
            </button>
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            {tab === "orders" && (
              <div>
                <h2 className="text-2xl font-heading font-bold mb-6">My Orders</h2>
                {ordersLoading ? (
                  <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground mb-4">You haven't placed any orders yet.</p>
                    <Button asChild className="bg-gradient-brand text-primary-foreground border-0"><Link to="/products">Browse Products</Link></Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map(order => (
                      <div key={order._id} className="bg-card rounded-xl border border-border p-5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                          <div>
                            <p className="font-heading font-semibold">#{order._id.slice(-8).toUpperCase()}</p>
                            <p className="text-xs text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${statusColors[order.orderStatus] || "bg-muted text-muted-foreground"}`}>{order.orderStatus}</span>
                            <span className="font-heading font-bold">PKR {order.totalPrice.toLocaleString()}</span>
                          </div>
                        </div>
                        <div className="flex gap-2 overflow-x-auto">
                          {order.orderItems.map((item, idx) => (
                            <img key={idx} src={item.image || ""} alt={item.name} className="w-14 h-14 rounded-lg object-cover border border-border" />
                          ))}
                        </div>
                        <div className="flex gap-2 mt-4">
                          <Button variant="outline" size="sm" asChild><Link to={`/orders/${order._id}`}>Track Order <ChevronRight className="h-3 w-3 ml-1" /></Link></Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            {tab === "settings" && (
              <div>
                <h2 className="text-2xl font-heading font-bold mb-6">Account Settings</h2>
                <div className="bg-card rounded-xl border border-border p-6 space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div><Label>First Name</Label><Input value={firstName} onChange={e => setFirstName(e.target.value)} className="mt-1" /></div>
                    <div><Label>Last Name</Label><Input value={lastName} onChange={e => setLastName(e.target.value)} className="mt-1" /></div>
                  </div>
                  <div><Label>Email</Label><Input value={email} onChange={e => setEmail(e.target.value)} className="mt-1" /></div>
                  <div><Label>Phone</Label><Input value={phone} onChange={e => setPhone(e.target.value)} className="mt-1" /></div>
                  <div><Label>Address</Label><Input value={address} onChange={e => setAddress(e.target.value)} className="mt-1" /></div>
                  <Button className="bg-gradient-brand text-primary-foreground border-0" onClick={handleSaveSettings} disabled={saving}>
                    {saving ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Saving...</> : "Save Changes"}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
