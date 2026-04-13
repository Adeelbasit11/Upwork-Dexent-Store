import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Package, Truck, CheckCircle, Clock, MapPin, ChevronRight, Loader2 } from "lucide-react";
import Layout from "@/components/Layout";
import { orderService, type OrderData } from "@/services/orderService";

const steps = [
  { key: "processing", label: "Order Placed", icon: Clock },
  { key: "shipped", label: "Shipped", icon: Truck },
  { key: "delivered", label: "Delivered", icon: CheckCircle },
];

const statusIndex: Record<string, number> = { processing: 0, shipped: 1, delivered: 2, cancelled: -1 };

const OrderTracking = () => {
  const { id } = useParams();
  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!id) return;
      try {
        const data = await orderService.getOrderById(id);
        setOrder(data);
      } catch {
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) return <Layout><div className="container py-20 flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div></Layout>;
  if (!order) return <Layout><div className="container py-20 text-center"><h1 className="text-2xl font-heading font-bold">Order not found</h1></div></Layout>;

  const currentStep = statusIndex[order.orderStatus] ?? -1;

  return (
    <Layout>
      <div className="container py-8 max-w-3xl">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/profile" className="hover:text-foreground">My Orders</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">#{order._id.slice(-8).toUpperCase()}</span>
        </div>

        <div className="bg-card rounded-xl border border-border p-6 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-xl font-heading font-bold">#{order._id.slice(-8).toUpperCase()}</h1>
              <p className="text-sm text-muted-foreground">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="text-sm"><span className="text-muted-foreground">Payment: </span><span className="font-medium capitalize">{order.paymentStatus}</span></div>
          </div>

          {/* Progress */}
          <div className="flex items-center justify-between mb-12 relative">
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-border" />
            <div className="absolute top-5 left-0 h-0.5 bg-primary transition-all" style={{ width: `${Math.max(0, currentStep) * 50}%` }} />
            {steps.map((step, i) => (
              <div key={step.key} className="relative flex flex-col items-center z-10">
                <div className={`h-10 w-10 rounded-full flex items-center justify-center ${i <= currentStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  <step.icon className="h-5 w-5" />
                </div>
                <span className={`text-xs mt-2 font-medium ${i <= currentStep ? "text-foreground" : "text-muted-foreground"}`}>{step.label}</span>
              </div>
            ))}
          </div>

          {/* Shipping Address */}
          {order.shippingAddress && (
            <div className="mb-6">
              <h3 className="font-heading font-semibold mb-2">Shipping Address</h3>
              <p className="text-sm text-muted-foreground">{order.shippingAddress.address}, {order.shippingAddress.city} {order.shippingAddress.postalCode}</p>
            </div>
          )}

          {/* Items */}
          <h3 className="font-heading font-semibold mb-3">Items</h3>
          <div className="space-y-3">
            {order.orderItems.map((item, idx) => (
              <div key={idx} className="flex gap-3 p-3 bg-muted/50 rounded-lg">
                <img src={item.image || ""} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <span className="text-sm font-heading font-bold">PKR {(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-border flex justify-between font-heading font-bold text-lg">
            <span>Total</span><span>PKR {order.totalPrice.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default OrderTracking;
