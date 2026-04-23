import { useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { LogOut, Plus, Trash2, Loader2 } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import { useProducts } from "@/hooks/useProducts";
import { supabase } from "@/integrations/supabase/client";
import { formatPrice } from "@/lib/format";
import { resolveProductImage } from "@/lib/productImage";
import { toast } from "sonner";

const initialForm = {
  name: "",
  description: "",
  price: "",
  image_url: "",
  category: "",
  stock: "10",
  featured: false,
};

const Admin = () => {
  const { user, isAdmin, loading, signOut } = useAuth();
  const { products, refetch } = useProducts();
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);

  if (loading) {
    return (
      <Layout>
        <div className="container py-32 text-center text-muted-foreground">Loading…</div>
      </Layout>
    );
  }

  if (!user) return <Navigate to="/auth" replace />;

  if (!isAdmin) {
    return (
      <Layout>
        <div className="container py-24 max-w-md mx-auto text-center">
          <h1 className="font-display text-3xl font-medium mb-3">Not authorized</h1>
          <p className="text-muted-foreground mb-6">
            Your account doesn't have admin access. Ask an existing admin to grant the <code className="font-mono">admin</code> role.
          </p>
          <p className="text-xs text-muted-foreground mb-6 font-mono">{user.email}</p>
          <Button variant="outline" onClick={signOut}>Sign out</Button>
        </div>
      </Layout>
    );
  }

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const { error } = await supabase.from("products").insert({
      name: form.name,
      description: form.description,
      price: Number(form.price),
      image_url: form.image_url || "",
      category: form.category,
      stock: Number(form.stock),
      featured: form.featured,
    });
    setSaving(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Product added");
    setForm(initialForm);
    refetch();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) toast.error(error.message);
    else {
      toast.success("Deleted");
      refetch();
    }
  };

  return (
    <Layout>
      <section className="container py-12">
        <div className="flex items-start justify-between gap-4 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-2">Admin</p>
            <h1 className="font-display text-4xl md:text-5xl font-medium tracking-tight">Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-2">{user.email}</p>
          </div>
          <Button variant="outline" onClick={signOut}><LogOut className="h-4 w-4" /> Sign out</Button>
        </div>

        <div className="grid lg:grid-cols-[400px_1fr] gap-12 items-start">
          <form onSubmit={handleAdd} className="bg-card border border-border rounded-2xl p-6 shadow-soft space-y-4 lg:sticky lg:top-24">
            <h2 className="font-display text-xl font-medium mb-2">Add product</h2>
            <div>
              <Label htmlFor="p-name">Name</Label>
              <Input id="p-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 rounded-lg" />
            </div>
            <div>
              <Label htmlFor="p-desc">Description</Label>
              <Textarea id="p-desc" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="mt-1.5 rounded-lg" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="p-price">Price (€)</Label>
                <Input id="p-price" type="number" min="0" step="1" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="mt-1.5 rounded-lg" />
              </div>
              <div>
                <Label htmlFor="p-stock">Stock</Label>
                <Input id="p-stock" type="number" min="0" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="mt-1.5 rounded-lg" />
              </div>
            </div>
            <div>
              <Label htmlFor="p-cat">Category</Label>
              <Input id="p-cat" required placeholder="Audio, Apparel…" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="mt-1.5 rounded-lg" />
            </div>
            <div>
              <Label htmlFor="p-img">Image URL</Label>
              <Input id="p-img" placeholder="https://…" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} className="mt-1.5 rounded-lg" />
            </div>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="h-4 w-4 rounded border-border accent-foreground"
              />
              Mark as featured
            </label>
            <Button type="submit" variant="hero" className="w-full" disabled={saving}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              Add product
            </Button>
          </form>

          <div>
            <h2 className="font-display text-xl font-medium mb-6">Catalogue ({products.length})</h2>
            <div className="space-y-3">
              {products.map((p) => (
                <div key={p.id} className="bg-card border border-border rounded-xl p-4 flex items-center gap-4 shadow-soft">
                  <div className="surface-warm h-16 w-16 rounded-lg overflow-hidden shrink-0">
                    {p.image_url && (
                      <img src={resolveProductImage(p.image_url)} alt={p.name} className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.category} · {p.stock} in stock {p.featured && "· ★"}</p>
                  </div>
                  <p className="font-medium tabular-nums">{formatPrice(p.price)}</p>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(p.id)} aria-label="Delete">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Admin;
