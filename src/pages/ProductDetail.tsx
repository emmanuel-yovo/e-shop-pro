import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Minus, Plus, Truck, RefreshCw, Shield } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useProduct } from "@/hooks/useProducts";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import { resolveProductImage } from "@/lib/productImage";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams();
  const { product, loading } = useProduct(id);
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (loading) {
    return (
      <Layout>
        <div className="container py-24 grid md:grid-cols-2 gap-12 animate-pulse">
          <div className="aspect-square bg-muted rounded-3xl" />
          <div className="space-y-4">
            <div className="h-4 w-24 bg-muted rounded" />
            <div className="h-12 w-3/4 bg-muted rounded" />
            <div className="h-4 w-full bg-muted rounded" />
          </div>
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="container py-32 text-center">
          <p className="text-muted-foreground">Product not found.</p>
          <Link to="/shop"><Button variant="link" className="mt-4">Back to shop</Button></Link>
        </div>
      </Layout>
    );
  }

  const handleAdd = () => {
    add(product, qty);
    setAdded(true);
    toast.success(`${product.name} added to your bag`);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <Layout>
      <div className="container py-8">
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth">
          <ArrowLeft className="h-4 w-4" /> Back to shop
        </Link>
      </div>

      <section className="container pb-24 grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <div className="surface-warm aspect-square rounded-3xl overflow-hidden shadow-soft animate-scale-in">
          <img
            src={resolveProductImage(product.image_url)}
            alt={product.name}
            width={1024}
            height={1024}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:pt-8 animate-fade-up">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-4">
            {product.category}
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-medium tracking-tight leading-[1.05]">
            {product.name}
          </h1>
          <p className="mt-6 text-2xl font-sans tabular-nums">{formatPrice(product.price)}</p>
          <p className="mt-8 text-muted-foreground leading-relaxed text-base">
            {product.description}
          </p>

          <div className="mt-10 flex items-center gap-4">
            <div className="inline-flex items-center border border-border rounded-full">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="h-12 w-12 flex items-center justify-center hover:bg-secondary rounded-l-full transition-smooth"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center font-medium tabular-nums">{qty}</span>
              <button
                onClick={() => setQty(Math.min(product.stock, qty + 1))}
                className="h-12 w-12 flex items-center justify-center hover:bg-secondary rounded-r-full transition-smooth"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <Button
              variant="hero"
              size="lg"
              onClick={handleAdd}
              disabled={product.stock === 0}
              className="flex-1"
            >
              {added ? (<><Check className="h-4 w-4" /> Added</>) : product.stock === 0 ? "Sold out" : "Add to bag"}
            </Button>
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            {product.stock > 0 ? `${product.stock} in stock — ships within 48h` : "Currently unavailable"}
          </p>

          <div className="mt-12 grid grid-cols-3 gap-6 pt-8 border-t border-border/50">
            {[
              { icon: Truck, label: "Free shipping", sub: "On orders over €100" },
              { icon: RefreshCw, label: "30-day returns", sub: "No questions asked" },
              { icon: Shield, label: "2-year warranty", sub: "On every product" },
            ].map((f) => (
              <div key={f.label}>
                <f.icon className="h-5 w-5 text-accent mb-2" />
                <p className="text-sm font-medium">{f.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{f.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProductDetail;
