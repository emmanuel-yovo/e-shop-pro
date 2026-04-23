import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, CreditCard, Loader2 } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { formatPrice } from "@/lib/format";
import { toast } from "sonner";

const Checkout = () => {
  const { items, subtotal, clear } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: user?.email ?? "",
    address: "",
    city: "",
    postal: "",
    country: "France",
  });

  const shipping = subtotal > 100 ? 0 : 9;
  const total = subtotal + shipping;

  if (items.length === 0 && !done) {
    return (
      <Layout>
        <div className="container py-32 text-center">
          <p className="text-muted-foreground">Your bag is empty.</p>
          <Link to="/shop"><Button variant="link" className="mt-4">Continue shopping</Button></Link>
        </div>
      </Layout>
    );
  }

  if (done) {
    return (
      <Layout>
        <div className="container py-32 text-center max-w-md mx-auto animate-fade-up">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-accent/15 text-accent mb-6">
            <Check className="h-10 w-10" />
          </div>
          <h1 className="font-display text-4xl font-medium mb-4">Thank you.</h1>
          <p className="text-muted-foreground mb-2">Your order has been received.</p>
          <p className="text-xs text-muted-foreground mb-8 font-mono">#{done.slice(0, 8).toUpperCase()}</p>
          <Link to="/"><Button variant="hero" size="lg">Back to home</Button></Link>
        </div>
      </Layout>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const { data, error } = await supabase
      .from("orders")
      .insert({
        user_id: user?.id ?? null,
        customer_name: form.name,
        customer_email: form.email,
        shipping_address: form.address,
        city: form.city,
        postal_code: form.postal,
        country: form.country,
        items: items.map((i) => ({
          product_id: i.product.id,
          name: i.product.name,
          price: i.product.price,
          quantity: i.quantity,
        })),
        total,
        status: "pending",
      })
      .select("id")
      .single();

    if (error) {
      toast.error("Could not place order. Please try again.");
      setSubmitting(false);
      return;
    }

    // Simulate payment delay
    await new Promise((r) => setTimeout(r, 800));

    clear();
    setDone(data.id);
    setSubmitting(false);
  };

  return (
    <Layout>
      <section className="container py-16">
        <h1 className="font-display text-4xl md:text-5xl font-medium tracking-tight mb-12">Checkout</h1>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-[1fr_400px] gap-12">
          <div className="space-y-10">
            <div>
              <h2 className="font-display text-xl font-medium mb-6">Contact</h2>
              <div className="grid gap-4">
                <div>
                  <Label htmlFor="name">Full name</Label>
                  <Input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 h-12 rounded-xl" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-2 h-12 rounded-xl" />
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-medium mb-6">Shipping</h2>
              <div className="grid gap-4">
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="mt-2 h-12 rounded-xl" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input id="city" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="mt-2 h-12 rounded-xl" />
                  </div>
                  <div>
                    <Label htmlFor="postal">Postal code</Label>
                    <Input id="postal" required value={form.postal} onChange={(e) => setForm({ ...form, postal: e.target.value })} className="mt-2 h-12 rounded-xl" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="country">Country</Label>
                  <Input id="country" required value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="mt-2 h-12 rounded-xl" />
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-medium mb-6">Payment</h2>
              <div className="border border-dashed border-border rounded-2xl p-6 flex items-start gap-4 bg-secondary/40">
                <CreditCard className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium">Simulated payment</p>
                  <p className="text-muted-foreground mt-1">
                    Demo checkout — no real card is charged. Connect Stripe later to accept live payments.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 h-fit bg-card border border-border rounded-2xl p-8 shadow-soft">
            <h2 className="font-display text-xl font-medium mb-6">Order</h2>
            <div className="space-y-4 mb-6">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground truncate pr-3">{product.name} × {quantity}</span>
                  <span className="tabular-nums whitespace-nowrap">{formatPrice(quantity * Number(product.price))}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="tabular-nums">{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span className="tabular-nums">{shipping === 0 ? "Free" : formatPrice(shipping)}</span></div>
            </div>
            <div className="flex justify-between font-medium text-lg mt-4 pt-4 border-t border-border">
              <span>Total</span><span className="tabular-nums">{formatPrice(total)}</span>
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full mt-8" disabled={submitting}>
              {submitting ? (<><Loader2 className="h-4 w-4 animate-spin" /> Processing</>) : "Place order"}
            </Button>
          </aside>
        </form>
      </section>
    </Layout>
  );
};

export default Checkout;
