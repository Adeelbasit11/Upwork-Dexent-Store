import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CreditCard, Banknote, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Layout from "@/components/Layout";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { orderService } from "@/services/orderService";
import { toast } from "sonner";

const Checkout = () => {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "cod">("cod");
  const [loading, setLoading] = useState(false);
  const shipping = total > 5000 ? 0 : 250;

  // Shipping form state
  const nameParts = user?.name?.split(" ") || [""];
  const [firstName, setFirstName] = useState(nameParts[0] || "");
  const [lastName, setLastName] = useState(nameParts.slice(1).join(" ") || "");
  const [emailField, setEmailField] = useState(user?.email || "");
  const [phoneField, setPhoneField] = useState(user?.phone || "");
  const [addressField, setAddressField] = useState(user?.address || "");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");

  if (items.length === 0) {
    return <Layout><div className="container py-20 text-center"><h1 className="text-2xl font-heading font-bold mb-4">No items in cart</h1><Button asChild><Link to="/products">Browse Products</Link></Button></div></Layout>;
  }

  const handlePlaceOrder = async () => {
    if (!addressField || !city) {
      toast.error("Please fill in shipping information");
      return;
    }
    setLoading(true);
    try {
      const orderItems = items.map(item => ({
        product: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        image: item.image,
      }));
      await orderService.createOrder({
        orderItems,
        shippingAddress: {
          address: addressField,
          city,
          postalCode: zip,
          country: "Pakistan",
        },
        paymentMethod: paymentMethod === "cod" ? "COD" : "Stripe",
        totalPrice: total + shipping,
      });
      clearCart();
      toast.success("Order placed successfully!");
      navigate("/profile");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container py-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/cart" className="hover:text-foreground">Cart</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">Checkout</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="font-heading font-bold text-lg mb-4">Shipping Information</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div><Label htmlFor="firstName">First Name</Label><Input id="firstName" placeholder="Muhammad" className="mt-1" value={firstName} onChange={e => setFirstName(e.target.value)} /></div>
                <div><Label htmlFor="lastName">Last Name</Label><Input id="lastName" placeholder="Ahmed" className="mt-1" value={lastName} onChange={e => setLastName(e.target.value)} /></div>
                <div className="md:col-span-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" placeholder="email@example.com" className="mt-1" value={emailField} onChange={e => setEmailField(e.target.value)} /></div>
                <div className="md:col-span-2"><Label htmlFor="phone">Phone</Label><Input id="phone" placeholder="+92 300 1234567" className="mt-1" value={phoneField} onChange={e => setPhoneField(e.target.value)} /></div>
                <div className="md:col-span-2"><Label htmlFor="address">Address</Label><Input id="address" placeholder="House #, Street, Area" className="mt-1" value={addressField} onChange={e => setAddressField(e.target.value)} /></div>
                <div><Label htmlFor="city">City</Label><Input id="city" placeholder="Lahore" className="mt-1" value={city} onChange={e => setCity(e.target.value)} /></div>
                <div><Label htmlFor="zip">Postal Code</Label><Input id="zip" placeholder="54000" className="mt-1" value={zip} onChange={e => setZip(e.target.value)} /></div>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="font-heading font-bold text-lg mb-4">Payment Method</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <button onClick={() => setPaymentMethod("cod")} className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${paymentMethod === "cod" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
                  <Banknote className="h-6 w-6 text-primary" />
                  <div className="text-left"><p className="font-medium text-sm">Cash on Delivery</p><p className="text-xs text-muted-foreground">Pay when you receive</p></div>
                </button>
                <button onClick={() => setPaymentMethod("stripe")} className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${paymentMethod === "stripe" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
                  <CreditCard className="h-6 w-6 text-primary" />
                  <div className="text-left"><p className="font-medium text-sm">Credit / Debit Card</p><p className="text-xs text-muted-foreground">Stripe secure payment</p></div>
                </button>
              </div>
              {paymentMethod === "stripe" && (
                <div className="mt-4 space-y-4 p-4 bg-muted/50 rounded-lg">
                  <div><Label>Card Number</Label><Input placeholder="4242 4242 4242 4242" className="mt-1" /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><Label>Expiry</Label><Input placeholder="MM/YY" className="mt-1" /></div>
                    <div><Label>CVC</Label><Input placeholder="123" className="mt-1" /></div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-card rounded-xl border border-border p-6 h-fit sticky top-24">
            <h2 className="font-heading font-bold text-lg mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4">
              {items.map(item => (
                <div key={item.id} className="flex gap-3">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium line-clamp-1">{item.name}</p>
                    <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-xs font-medium">PKR {(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2 text-sm border-t border-border pt-4">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>PKR {total.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping === 0 ? "Free" : `PKR ${shipping}`}</span></div>
            </div>
            <div className="border-t border-border pt-4 mt-4 flex justify-between font-heading font-bold text-lg">
              <span>Total</span><span>PKR {(total + shipping).toLocaleString()}</span>
            </div>
            <Button className="w-full mt-4 bg-gradient-brand text-primary-foreground border-0 h-12" onClick={handlePlaceOrder} disabled={loading}>
              {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Processing...</> : "Place Order"}
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Checkout;
