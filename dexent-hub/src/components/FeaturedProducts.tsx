import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import ProductCard from "./ProductCard";
import { productService, type ProductData } from "@/services/productService";

const FeaturedProducts = () => {
  const [products, setProducts] = useState<ProductData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await productService.getProducts({ sort: "ratings", limit: 8 });
        setProducts(res.data);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <section id="shop" className="py-16 md:py-24 bg-muted/50">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold">
              Featured <span className="text-gradient-brand">Products</span>
            </h2>
            <p className="mt-3 text-muted-foreground">Hand-picked accessories loved by our customers</p>
          </div>
          <Link to="/products" className="text-sm font-medium text-primary hover:underline underline-offset-4">
            View All Products →
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product, i) => (
              <Link key={product._id} to={`/products/${product._id}`} className="animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                <ProductCard name={product.name} price={product.price} originalPrice={product.originalPrice} image={product.image || product.images?.[0]} rating={product.ratings} reviews={product.numReviews} badge={product.badge} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
