import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal, Grid3X3, List, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { productService, type ProductData } from "@/services/productService";
import { categoryService, type CategoryData } from "@/services/categoryService";

const Products = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 25000]);
  const [showFilters, setShowFilters] = useState(false);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [products, setProducts] = useState<ProductData[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [categories, setCategories] = useState<CategoryData[]>([]);
  const [brands, setBrands] = useState<string[]>([]);

  // Fetch categories & brands dynamically
  useEffect(() => {
    categoryService.getCategories().then(setCategories).catch(() => {});
    productService.getProducts({ limit: 200 }).then(res => {
      const uniqueBrands = [...new Set(res.data.map(p => p.brand).filter(Boolean))];
      setBrands(uniqueBrands.sort());
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const sortMap: Record<string, string> = {
          "price-low": "price_asc",
          "price-high": "price_desc",
          "rating": "ratings",
          "newest": "",
          "featured": "",
        };
        const res = await productService.getProducts({
          keyword: search || undefined,
          category: selectedCategory.length === 1 ? selectedCategory[0] : undefined,
          brand: selectedBrands.length === 1 ? selectedBrands[0] : undefined,
          minPrice: priceRange[0] > 0 ? priceRange[0] : undefined,
          maxPrice: priceRange[1] < 25000 ? priceRange[1] : undefined,
          sort: sortMap[sortBy] || undefined,
          limit: 50,
        });
        let result = res.data;
        // Client-side multi-filter for multiple categories/brands
        if (selectedCategory.length > 1) {
          result = result.filter(p => selectedCategory.includes(p.category));
        }
        if (selectedBrands.length > 1) {
          result = result.filter(p => selectedBrands.includes(p.brand));
        }
        setProducts(result);
        setTotalCount(result.length);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(fetchProducts, 300);
    return () => clearTimeout(debounce);
  }, [search, selectedCategory, selectedBrands, sortBy, priceRange]);

  const filtered = products;

  const toggleFilter = (arr: string[], val: string, setter: (v: string[]) => void) => {
    setter(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val]);
  };

  const FilterPanel = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-heading font-semibold mb-3">Categories</h3>
        <div className="space-y-2">
          {categories.map(c => (
            <label key={c._id} className="flex items-center gap-2 text-sm cursor-pointer">
              <Checkbox checked={selectedCategory.includes(c.slug)} onCheckedChange={() => toggleFilter(selectedCategory, c.slug, setSelectedCategory)} />
              <span className="text-muted-foreground hover:text-foreground transition-colors">{c.name}</span>
              {c.count !== undefined && <span className="ml-auto text-xs text-muted-foreground">({c.count})</span>}
            </label>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-heading font-semibold mb-3">Brands</h3>
        <div className="space-y-2">
          {brands.map(b => (
            <label key={b} className="flex items-center gap-2 text-sm cursor-pointer">
              <Checkbox checked={selectedBrands.includes(b)} onCheckedChange={() => toggleFilter(selectedBrands, b, setSelectedBrands)} />
              <span className="text-muted-foreground hover:text-foreground transition-colors">{b}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-heading font-semibold mb-3">Price Range</h3>
        <div className="flex gap-2">
          <Input type="number" placeholder="Min" value={priceRange[0] || ""} onChange={e => setPriceRange([Number(e.target.value), priceRange[1]])} className="text-sm" />
          <Input type="number" placeholder="Max" value={priceRange[1] || ""} onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])} className="text-sm" />
        </div>
      </div>
      <Button variant="outline" className="w-full" onClick={() => { setSelectedCategory([]); setSelectedBrands([]); setPriceRange([0, 25000]); setSearch(""); }}>
        Clear All Filters
      </Button>
    </div>
  );

  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-heading font-bold">All Products</h1>
            <p className="text-muted-foreground mt-1">{filtered.length} products found</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative flex-1 md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low → High</SelectItem>
                <SelectItem value="price-high">Price: High → Low</SelectItem>
                <SelectItem value="rating">Top Rated</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
              </SelectContent>
            </Select>
            <div className="hidden md:flex border rounded-lg">
              <Button variant={view === "grid" ? "secondary" : "ghost"} size="icon" onClick={() => setView("grid")}><Grid3X3 className="h-4 w-4" /></Button>
              <Button variant={view === "list" ? "secondary" : "ghost"} size="icon" onClick={() => setView("list")}><List className="h-4 w-4" /></Button>
            </div>
            <Button variant="outline" className="md:hidden" onClick={() => setShowFilters(!showFilters)}>
              <SlidersHorizontal className="h-4 w-4 mr-2" /> Filters
            </Button>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar filters desktop */}
          <aside className="hidden md:block w-64 shrink-0">
            <div className="sticky top-24 bg-card rounded-xl border border-border p-5">
              <FilterPanel />
            </div>
          </aside>

          {/* Mobile filters */}
          {showFilters && (
            <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm md:hidden" onClick={() => setShowFilters(false)}>
              <div className="absolute right-0 top-0 h-full w-80 bg-card border-l border-border p-6 overflow-y-auto" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-heading font-bold text-lg">Filters</h2>
                  <Button variant="ghost" size="icon" onClick={() => setShowFilters(false)}><X className="h-5 w-5" /></Button>
                </div>
                <FilterPanel />
              </div>
            </div>
          )}

          {/* Products grid */}
          <div className="flex-1">
            {loading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-xl font-heading font-semibold mb-2">No products found</p>
                <p className="text-muted-foreground">Try adjusting your filters or search term.</p>
              </div>
            ) : (
              <div className={view === "grid" ? "grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6" : "space-y-4"}>
                {filtered.map(p => (
                  <Link key={p._id} to={`/products/${p._id}`}>
                    <ProductCard name={p.name} price={p.price} originalPrice={p.originalPrice} image={p.image || p.images?.[0]} rating={p.ratings} reviews={p.numReviews} badge={p.badge} />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Products;
