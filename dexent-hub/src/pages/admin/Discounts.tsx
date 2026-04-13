import { useState, useEffect } from "react";
import { Plus, Trash2, Tag, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import AdminLayout from "@/components/AdminLayout";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { discountService, type DiscountData } from "@/services/discountService";
import { toast } from "sonner";

const AdminDiscounts = () => {
  const [discounts, setDiscounts] = useState<DiscountData[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({ code: "", type: "percentage", value: "", minOrder: "", usageLimit: "100", expiry: "" });

  const fetchDiscounts = async () => {
    try {
      const data = await discountService.getDiscounts();
      setDiscounts(data);
    } catch {
      setDiscounts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchDiscounts(); }, []);

  const handleCreate = async () => {
    if (!form.code || !form.type || !form.value || !form.expiry) {
      toast.error("Please fill in code, type, value, and expiry date");
      return;
    }
    setSaving(true);
    try {
      await discountService.createDiscount({
        code: form.code,
        type: form.type,
        value: Number(form.value),
        minOrder: Number(form.minOrder) || 0,
        usageLimit: Number(form.usageLimit) || 100,
        expiry: form.expiry,
      });
      toast.success("Coupon created!");
      setForm({ code: "", type: "percentage", value: "", minOrder: "", usageLimit: "100", expiry: "" });
      setDialogOpen(false);
      fetchDiscounts();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to create coupon");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this coupon?")) return;
    try {
      await discountService.deleteDiscount(id);
      setDiscounts(prev => prev.filter(d => d._id !== id));
      toast.success("Coupon deleted");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to delete coupon");
    }
  };

  const toggleActive = async (d: DiscountData) => {
    try {
      const updated = await discountService.updateDiscount(d._id, { active: !d.active });
      setDiscounts(prev => prev.map(x => x._id === d._id ? updated : x));
      toast.success(updated.active ? "Coupon activated" : "Coupon deactivated");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update");
    }
  };

  const formatValue = (d: DiscountData) => d.type === "percentage" ? `${d.value}%` : `PKR ${d.value.toLocaleString()}`;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-heading font-bold">Discounts & Coupons</h1>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-brand text-primary-foreground border-0"><Plus className="h-4 w-4 mr-2" />Create Coupon</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Create Coupon</DialogTitle></DialogHeader>
              <div className="space-y-4 pt-4">
                <div><Label>Coupon Code *</Label><Input placeholder="e.g. SUMMER25" className="mt-1" value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value }))} /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Type *</Label>
                    <Select value={form.type} onValueChange={v => setForm(f => ({ ...f, type: v }))}>
                      <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="percentage">Percentage</SelectItem>
                        <SelectItem value="fixed">Fixed Amount</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div><Label>Value *</Label><Input type="number" placeholder={form.type === "percentage" ? "e.g. 25" : "e.g. 500"} className="mt-1" value={form.value} onChange={e => setForm(f => ({ ...f, value: e.target.value }))} /></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div><Label>Min Order (PKR)</Label><Input type="number" placeholder="0" className="mt-1" value={form.minOrder} onChange={e => setForm(f => ({ ...f, minOrder: e.target.value }))} /></div>
                  <div><Label>Usage Limit</Label><Input type="number" placeholder="100" className="mt-1" value={form.usageLimit} onChange={e => setForm(f => ({ ...f, usageLimit: e.target.value }))} /></div>
                </div>
                <div><Label>Expiry Date *</Label><Input type="date" className="mt-1" value={form.expiry} onChange={e => setForm(f => ({ ...f, expiry: e.target.value }))} /></div>
                <Button className="w-full bg-gradient-brand text-primary-foreground border-0" onClick={handleCreate} disabled={saving}>
                  {saving ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Saving...</> : "Save Coupon"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardContent className="p-0">
            {loading ? (
              <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
            ) : discounts.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">No coupons yet. Create your first one!</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-border text-left">
                    <th className="p-4 text-muted-foreground font-medium">Code</th>
                    <th className="p-4 text-muted-foreground font-medium">Discount</th>
                    <th className="p-4 text-muted-foreground font-medium hidden md:table-cell">Min Order</th>
                    <th className="p-4 text-muted-foreground font-medium hidden md:table-cell">Usage</th>
                    <th className="p-4 text-muted-foreground font-medium">Status</th>
                    <th className="p-4 text-muted-foreground font-medium hidden md:table-cell">Expiry</th>
                    <th className="p-4 text-muted-foreground font-medium">Actions</th>
                  </tr></thead>
                  <tbody>
                    {discounts.map(d => (
                      <tr key={d._id} className="border-b border-border last:border-0 hover:bg-muted/50">
                        <td className="p-4"><div className="flex items-center gap-2"><Tag className="h-4 w-4 text-primary" /><span className="font-mono font-bold">{d.code}</span></div></td>
                        <td className="p-4 font-medium">{formatValue(d)}</td>
                        <td className="p-4 hidden md:table-cell text-muted-foreground">PKR {d.minOrder.toLocaleString()}</td>
                        <td className="p-4 hidden md:table-cell">{d.used}/{d.usageLimit}</td>
                        <td className="p-4">
                          <button onClick={() => toggleActive(d)} className={`px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer transition-colors ${d.active && !d.isExpired ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>
                            {d.isExpired ? "Expired" : d.active ? "Active" : "Inactive"}
                          </button>
                        </td>
                        <td className="p-4 hidden md:table-cell text-muted-foreground">{new Date(d.expiry).toLocaleDateString()}</td>
                        <td className="p-4">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(d._id)}><Trash2 className="h-3.5 w-3.5" /></Button>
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

export default AdminDiscounts;
