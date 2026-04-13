import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { useWishlist } from "@/contexts/WishlistContext";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

const Wishlist = () => {
  const { items, removeItem } = useWishlist();
  const { addItem } = useCart();

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-heading font-bold mb-2">Your Wishlist is Empty</h1>
          <p className="text-muted-foreground mb-6">Save items you love for later.</p>
          <Button asChild className="bg-gradient-brand text-primary-foreground border-0"><Link to="/products">Browse Products</Link></Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-8">
        <h1 className="text-3xl font-heading font-bold mb-8">My Wishlist ({items.length})</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map(p => (
            <div key={p.id} className="bg-card rounded-xl border border-border overflow-hidden">
              <Link to={`/products/${p.id}`} className="block aspect-square overflow-hidden bg-muted">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition-transform" />
              </Link>
              <div className="p-4 space-y-2">
                <Link to={`/products/${p.id}`} className="text-sm font-medium line-clamp-2 hover:text-primary">{p.name}</Link>
                <p className="font-heading font-bold">PKR {p.price.toLocaleString()}</p>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 bg-gradient-brand text-primary-foreground border-0" onClick={() => { addItem(p); toast.success("Added to cart"); }}>
                    <ShoppingCart className="h-3 w-3 mr-1" /> Add
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => { removeItem(p.id); toast.info("Removed"); }}>
                    <Heart className="h-3 w-3 fill-current text-destructive" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Wishlist;
