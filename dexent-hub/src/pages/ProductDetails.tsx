import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Star, Heart, ShoppingCart, Truck, Shield, RotateCcw, Minus, Plus, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { useAuth } from "@/contexts/AuthContext";
import { productService, type ProductData } from "@/services/productService";
import { toast } from "sonner";

const ProductDetails = () => {
  const { id } = useParams();
  const { addItem } = useCart();
  const { addItem: addWish, removeItem: removeWish, isInWishlist } = useWishlist();
  const { user } = useAuth();
  const [product, setProduct] = useState<ProductData | null>(null);
  const [related, setRelated] = useState<ProductData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"desc" | "reviews" | "specs">("desc");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewLoading, setReviewLoading] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const data = await productService.getProductById(id);
        setProduct(data);
        // Fetch related products
        const relRes = await productService.getProducts({ category: data.category, limit: 5 });
        setRelated(relRes.data.filter(p => p._id !== data._id).slice(0, 4));
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <Layout><div className="container py-20 flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div></Layout>;
  if (!product) return <Layout><div className="container py-20 text-center"><h1 className="text-2xl font-heading font-bold">Product Not Found</h1></div></Layout>;

  const wished = isInWishlist(product._id);

  const handleAddToCart = () => {
    const cartProduct = { ...product, id: product._id, image: product.image || product.images?.[0] || "", rating: product.ratings, reviews: product.numReviews, stockCount: product.stock };
    addItem(cartProduct as any, quantity, selectedColor);
    toast.success(`${product.name} added to cart!`);
  };

  const toggleWishlist = () => {
    const wishProduct = { ...product, id: product._id, image: product.image || product.images?.[0] || "", rating: product.ratings, reviews: product.numReviews, stockCount: product.stock };
    if (wished) { removeWish(product._id); toast.info("Removed from wishlist"); }
    else { addWish(wishProduct as any); toast.success("Added to wishlist"); }
  };

  const handleSubmitReview = async () => {
    if (!user) { toast.error("Please login to write a review"); return; }
    if (!reviewComment.trim()) { toast.error("Please write a comment"); return; }
    setReviewLoading(true);
    try {
      const updated = await productService.createReview(product._id, { rating: reviewRating, comment: reviewComment });
      setProduct(updated);
      setReviewComment("");
      setReviewRating(5);
      toast.success("Review submitted!");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to submit review");
    } finally {
      setReviewLoading(false);
    }
  };

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="container py-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/products" className="hover:text-foreground">Products</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">{product.name}</span>
        </div>
      </div>

      <div className="container pb-16">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-square rounded-xl overflow-hidden bg-muted border border-border">
              <img src={product.images[selectedImage] || product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${i === selectedImage ? "border-primary" : "border-border"}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="space-y-6">
            {product.badge && <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-gradient-brand text-primary-foreground">{product.badge}</span>}
            <h1 className="text-2xl lg:text-3xl font-heading font-bold">{product.name}</h1>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.ratings) ? "text-accent fill-accent" : "text-muted"}`} />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">{product.ratings} ({product.numReviews} reviews)</span>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-heading font-bold">PKR {product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-muted-foreground line-through">PKR {product.originalPrice.toLocaleString()}</span>
                  <span className="text-sm font-bold text-destructive">-{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%</span>
                </>
              )}
            </div>

            <p className="text-muted-foreground leading-relaxed">{product.description}</p>

            {product.colors && (
              <div>
                <p className="text-sm font-medium mb-2">Color: {selectedColor || "Select a color"}</p>
                <div className="flex gap-2">
                  {product.colors.map(c => (
                    <button key={c} onClick={() => setSelectedColor(c)} className={`px-4 py-2 rounded-lg border text-sm transition-all ${selectedColor === c ? "border-primary bg-primary/10 font-medium" : "border-border hover:border-primary/50"}`}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-4">
              <div className="flex items-center border border-border rounded-lg">
                <Button variant="ghost" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus className="h-4 w-4" /></Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button variant="ghost" size="icon" onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} disabled={product.stock === 0}><Plus className="h-4 w-4" /></Button>
              </div>
              <span className="text-sm text-muted-foreground">{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</span>
            </div>

            <div className="flex gap-3">
              <Button className={`flex-1 h-12 text-base ${product.stock > 0 ? 'bg-gradient-brand text-primary-foreground border-0' : ''}`} onClick={handleAddToCart} disabled={product.stock <= 0} variant={product.stock <= 0 ? "outline" : "default"}>
                {product.stock > 0 ? (<><ShoppingCart className="h-5 w-5 mr-2" /> Add to Cart</>) : "Out of Stock"}
              </Button>
              <Button variant="outline" size="icon" className={`h-12 w-12 ${wished ? "text-destructive border-destructive" : ""}`} onClick={toggleWishlist}>
                <Heart className={`h-5 w-5 ${wished ? "fill-current" : ""}`} />
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
              <div className="flex flex-col items-center text-center gap-1">
                <Truck className="h-5 w-5 text-primary" />
                <span className="text-xs text-muted-foreground">Free Delivery</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-xs text-muted-foreground">1 Year Warranty</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1">
                <RotateCcw className="h-5 w-5 text-primary" />
                <span className="text-xs text-muted-foreground">7-Day Return</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex border-b border-border">
            {(["desc", "reviews", "specs"] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === tab ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
                {tab === "desc" ? "Description" : tab === "reviews" ? "Reviews" : "Specifications"}
              </button>
            ))}
          </div>
          <div className="py-6">
            {activeTab === "desc" && (
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                <ul className="grid grid-cols-2 gap-2">
                  {product.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm"><span className="h-1.5 w-1.5 rounded-full bg-primary" />{f}</li>
                  ))}
                </ul>
              </div>
            )}
            {activeTab === "reviews" && (
              <div className="space-y-6">
                {product.reviews && product.reviews.length > 0 ? (
                  <div className="space-y-4">
                    {product.reviews.map((r) => (
                      <div key={r._id} className="bg-muted/50 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-sm">{r.name}</span>
                          <span className="text-xs text-muted-foreground">{new Date(r.createdAt).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1 mb-2">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={`h-3 w-3 ${i < r.rating ? "text-accent fill-accent" : "text-muted"}`} />
                          ))}
                        </div>
                        <p className="text-sm text-muted-foreground">{r.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">No reviews yet.</p>
                )}
                {user ? (
                  <div className="bg-muted/50 rounded-xl p-6 space-y-4">
                    <p className="font-heading font-semibold">Write a Review</p>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <button key={i} type="button" onClick={() => setReviewRating(i + 1)}>
                          <Star className={`h-5 w-5 ${i < reviewRating ? "text-accent fill-accent" : "text-muted"}`} />
                        </button>
                      ))}
                    </div>
                    <textarea className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[80px]" placeholder="Share your thoughts..." value={reviewComment} onChange={e => setReviewComment(e.target.value)} />
                    <Button onClick={handleSubmitReview} disabled={reviewLoading} className="bg-gradient-brand text-primary-foreground border-0">
                      {reviewLoading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Submitting...</> : "Submit Review"}
                    </Button>
                  </div>
                ) : (
                  <div className="bg-muted/50 rounded-xl p-6 text-center">
                    <p className="font-heading font-semibold">Login to write a review</p>
                    <Button variant="outline" className="mt-3" asChild><Link to="/login">Login</Link></Button>
                  </div>
                )}
              </div>
            )}
            {activeTab === "specs" && (
              <div className="space-y-2 max-w-md">
                <div className="flex justify-between py-2 border-b border-border text-sm"><span className="text-muted-foreground">SKU</span><span className="font-medium">{product.sku}</span></div>
                <div className="flex justify-between py-2 border-b border-border text-sm"><span className="text-muted-foreground">Brand</span><span className="font-medium">{product.brand}</span></div>
                <div className="flex justify-between py-2 border-b border-border text-sm"><span className="text-muted-foreground">Category</span><span className="font-medium capitalize">{product.category.replace("-", " ")}</span></div>
                <div className="flex justify-between py-2 border-b border-border text-sm"><span className="text-muted-foreground">Availability</span><span className={`font-medium ${product.inStock ? "text-green-600" : "text-destructive"}`}>{product.inStock ? "In Stock" : "Out of Stock"}</span></div>
              </div>
            )}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-heading font-bold mb-6">Related Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map(p => (
                <Link key={p._id} to={`/products/${p._id}`}>
                  <ProductCard name={p.name} price={p.price} originalPrice={p.originalPrice} image={p.image || p.images?.[0]} rating={p.ratings} reviews={p.numReviews} badge={p.badge} />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ProductDetails;
