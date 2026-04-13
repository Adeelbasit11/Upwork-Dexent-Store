import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Loader2, FolderOpen } from "lucide-react";
import Layout from "@/components/Layout";
import { categoryService, type CategoryData } from "@/services/categoryService";
import { productService } from "@/services/productService";

const fallbackImages: Record<string, string> = {
  "smartphones": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=400&fit=crop",
  "phone-cases": "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=400&fit=crop",
  "chargers": "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&h=400&fit=crop",
  "earphones": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop",
  "screen-protectors": "https://images.unsplash.com/photo-1530319067432-f2a729c03db5?w=600&h=400&fit=crop",
  "laptops": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop",
  "laptop-bags": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=400&fit=crop",
  "laptop-stands": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&h=400&fit=crop",
  "power-banks": "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&h=400&fit=crop",
  "smartwatches": "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=600&h=400&fit=crop",
  "tablets": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=400&fit=crop",
  "speakers": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=400&fit=crop",
};

const Categories = () => {
  const [categories, setCategories] = useState<CategoryData[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [cats, prodRes] = await Promise.all([
          categoryService.getCategories(),
          productService.getProducts({ limit: 200 }),
        ]);
        setCategories(cats);
        setBrands([...new Set(prodRes.data.map(p => p.brand).filter(Boolean))].sort());
      } catch { /* silent */ }
      setLoading(false);
    };
    load();
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-16 md:py-24 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--brand-cyan)/0.15),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,hsl(var(--brand-purple)/0.1),transparent_50%)]" />
        <div className="container relative text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary-foreground mb-4">
            Browse by <span className="text-gradient-brand">Category</span>
          </h1>
          <p className="text-primary-foreground/60 max-w-lg mx-auto text-lg">
            Find exactly what you need — organized by type for effortless shopping
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="container py-12 md:py-20">
        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
        ) : categories.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <FolderOpen className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p className="text-lg font-medium">No categories yet</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, i) => {
              const img = cat.image || fallbackImages[cat.slug] || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop";
              return (
                <Link
                  key={cat._id}
                  to={`/products?category=${cat.slug}`}
                  className="group relative rounded-2xl overflow-hidden border border-border bg-card shadow-card hover:shadow-card-hover transition-all duration-500 animate-fade-in"
                  style={{ animationDelay: `${i * 0.06}s` }}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-heading font-bold text-primary-foreground text-lg mb-1">{cat.name}</h3>
                    {cat.description && <p className="text-primary-foreground/70 text-sm mb-2">{cat.description}</p>}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-primary-foreground/50">{cat.count ?? 0} products</span>
                      <ArrowRight className="h-4 w-4 text-primary-foreground/70 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Featured Brands */}
      {brands.length > 0 && (
        <section className="border-t border-border py-16 bg-muted/30">
          <div className="container text-center">
            <h2 className="text-2xl font-heading font-bold mb-2">Trusted Brands</h2>
            <p className="text-muted-foreground mb-10">We stock accessories from the world's leading brands</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-12">
              {brands.map(b => (
                <Link key={b} to={`/products?brand=${b}`} className="text-lg font-heading font-bold text-muted-foreground/50 hover:text-foreground transition-colors cursor-pointer">{b}</Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default Categories;
