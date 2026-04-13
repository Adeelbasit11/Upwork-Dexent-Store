import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { useCart } from "@/contexts/CartContext";

const Cart = () => {
  const { items, updateQuantity, removeItem, total, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-heading font-bold mb-2">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-6">Looks like you haven't added anything yet.</p>
          <Button asChild className="bg-gradient-brand text-primary-foreground border-0">
            <Link to="/products">Browse Products</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const shipping = total > 5000 ? 0 : 250;

  return (
    <Layout>
      <div className="container py-8">
        <h1 className="text-3xl font-heading font-bold mb-8">Shopping Cart</h1>
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <div key={item.id + (item.selectedColor || "")} className="flex gap-4 bg-card rounded-xl border border-border p-4">
                <Link to={`/products/${item.id}`} className="w-24 h-24 rounded-lg overflow-hidden bg-muted shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/products/${item.id}`} className="font-medium text-sm hover:text-primary transition-colors line-clamp-2">{item.name}</Link>
                  {item.selectedColor && <p className="text-xs text-muted-foreground mt-1">Color: {item.selectedColor}</p>}
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-border rounded-lg">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus className="h-3 w-3" /></Button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus className="h-3 w-3" /></Button>
                    </div>
                    <span className="font-heading font-bold">PKR {(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive shrink-0" onClick={() => removeItem(item.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={clearCart}>Clear Cart</Button>
          </div>

          {/* Summary */}
          <div className="bg-card rounded-xl border border-border p-6 h-fit sticky top-24 space-y-4">
            <h2 className="font-heading font-bold text-lg">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>PKR {total.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping === 0 ? "Free" : `PKR ${shipping}`}</span></div>
              {shipping > 0 && <p className="text-xs text-muted-foreground">Free shipping on orders above PKR 5,000</p>}
            </div>
            <div className="border-t border-border pt-4 flex justify-between font-heading font-bold text-lg">
              <span>Total</span><span>PKR {(total + shipping).toLocaleString()}</span>
            </div>
            <Button asChild className="w-full bg-gradient-brand text-primary-foreground border-0 h-12">
              <Link to="/checkout">Proceed to Checkout <ArrowRight className="h-4 w-4 ml-2" /></Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link to="/products">Continue Shopping</Link>
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Cart;
