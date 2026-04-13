import { useState, useEffect } from "react";
import { Plus, Search, Pencil, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import AdminLayout from "@/components/AdminLayout";
import { productService, type ProductData } from "@/services/productService";
import { categoryService, type CategoryData } from "@/services/categoryService";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const emptyForm = { name: "", price: "", originalPrice: "", category: "", brand: "", description: "", image: "", sku: "", stock: "" };

const AdminProducts = () => {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState<ProductData[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [categories, setCategories] = useState<CategoryData[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form state for add/edit product
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    categoryService.getCategories().then(setCategories).catch(() => {});
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await productService.getProducts({ keyword: search || undefined, limit: 100 });
      setProducts(res.data);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    const debounce = setTimeout(fetchProducts, 300);
    return () => clearTimeout(debounce);
  }, [search]);

  const openEditDialog = (p: ProductData) => {
    setEditingId(p._id);
    setForm({
      name: p.name,
      price: String(p.price),
      originalPrice: p.originalPrice ? String(p.originalPrice) : "",
      category: p.category,
      brand: p.brand || "",
      description: p.description,
      image: p.image || p.images?.[0] || "",
      sku: p.sku || "",
      stock: String(p.stock),
    });
    setDialogOpen(true);
  };

  const openAddDialog = () => {
    setEditingId(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const handleSaveProduct = async () => {
    if (!form.name || !form.description || !form.price || !form.category) {
      toast.error("Please fill in required fields (name, description, price, category)");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        name: form.name,
        description: form.description,
        price: Number(form.price),
        originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
        category: form.category,
        brand: form.brand,
        image: form.image,
        images: form.image ? [form.image] : [],
        sku: form.sku,
        stock: Number(form.stock) || 0,
      } as any;

      if (editingId) {
        await productService.updateProduct(editingId, payload);
        toast.success("Product updated!");
      } else {
        await productService.createProduct(payload);
        toast.success("Product added!");
      }
      setForm(emptyForm);
      setEditingId(null);
      setDialogOpen(false);
      fetchProducts();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to save product");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await productService.deleteProduct(id);
      toast.success("Product deleted");
      setProducts(prev => prev.filter(p => p._id !== id));
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to delete product");
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h1 className="text-2xl font-heading font-bold">Products ({products.length})</h1>
          <Button className="bg-gradient-brand text-primary-foreground border-0" onClick={openAddDialog}><Plus className="h-4 w-4 mr-2" />Add Product</Button>
          <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) { setEditingId(null); setForm(emptyForm); } }}>
            <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
              <DialogHeader><DialogTitle>{editingId ? "Edit Product" : "Add New Product"}</DialogTitle></DialogHeader>
              <div className="space-y-4 pt-4">
                <div><Label>Product Name *</Label><Input placeholder="Enter product name" className="mt-1" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><Label>Price (PKR) *</Label><Input type="number" placeholder="0" className="mt-1" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} /></div>
                  <div><Label>Original Price</Label><Input type="number" placeholder="0" className="mt-1" value={form.originalPrice} onChange={e => setForm(f => ({ ...f, originalPrice: e.target.value }))} /></div>
                </div>
                <div>
                  <Label>Category *</Label>
                  <Select value={form.category} onValueChange={v => setForm(f => ({ ...f, category: v }))}>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select category" /></SelectTrigger>
                    <SelectContent>
                      {categories.map(c => (
                        <SelectItem key={c._id} value={c.slug}>{c.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div><Label>Brand</Label><Input placeholder="e.g. Apple" className="mt-1" value={form.brand} onChange={e => setForm(f => ({ ...f, brand: e.target.value }))} /></div>
                <div><Label>Description *</Label><textarea className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[80px]" placeholder="Product description..." value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} /></div>
                <div><Label>Image URL</Label><Input placeholder="https://..." className="mt-1" value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><Label>SKU</Label><Input placeholder="DX-XX-000" className="mt-1" value={form.sku} onChange={e => setForm(f => ({ ...f, sku: e.target.value }))} /></div>
                  <div><Label>Stock</Label><Input type="number" placeholder="0" className="mt-1" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} /></div>
                </div>
                <Button className="w-full bg-gradient-brand text-primary-foreground border-0" onClick={handleSaveProduct} disabled={saving}>
                  {saving ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Saving...</> : editingId ? "Update Product" : "Save Product"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>

        <Card>
          <CardContent className="p-0">
            {loading ? (
              <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-border text-left">
                    <th className="p-4 text-muted-foreground font-medium">Product</th>
                    <th className="p-4 text-muted-foreground font-medium">Price</th>
                    <th className="p-4 text-muted-foreground font-medium hidden md:table-cell">Category</th>
                    <th className="p-4 text-muted-foreground font-medium hidden md:table-cell">Stock</th>
                    <th className="p-4 text-muted-foreground font-medium">Actions</th>
                  </tr></thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p._id} className="border-b border-border last:border-0 hover:bg-muted/50">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img src={p.image || p.images?.[0] || ""} alt="" className="w-10 h-10 rounded-lg object-cover" />
                            <div>
                              <p className="font-medium line-clamp-1">{p.name}</p>
                              <p className="text-xs text-muted-foreground">{p.brand}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 font-heading font-bold">PKR {p.price.toLocaleString()}</td>
                        <td className="p-4 hidden md:table-cell capitalize text-muted-foreground">{p.category.replace("-", " ")}</td>
                        <td className="p-4 hidden md:table-cell">
                          <span className={`text-sm ${p.stock > 0 ? "text-green-600" : "text-destructive"}`}>{p.stock}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEditDialog(p)}><Pencil className="h-3.5 w-3.5" /></Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(p._id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminProducts;
