import { Link } from "react-router-dom";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import { resolveProductImage } from "@/lib/productImage";

const Cart = () => {
  const { items, subtotal, setQty, remove } = useCart();
  const { t } = useTranslation();
  const shipping = subtotal > 100 || subtotal === 0 ? 0 : 9;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container py-32 text-center max-w-md mx-auto">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full surface-warm mb-6">
            <ShoppingBag className="h-8 w-8 text-muted-foreground" />
          </div>
          <h1 className="font-display text-3xl font-medium mb-3">{t("cart.emptyTitle")}</h1>
          <p className="text-muted-foreground mb-8">{t("cart.emptySub")}</p>
          <Link to="/shop"><Button variant="hero" size="lg">{t("cart.browse")}</Button></Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="container py-16">
        <h1 className="font-display text-4xl md:text-5xl font-medium tracking-tight mb-12">{t("cart.title")}</h1>

        <div className="grid lg:grid-cols-[1fr_380px] gap-12">
          <div className="space-y-6">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-5 pb-6 border-b border-border/50">
                <Link to={`/product/${product.id}`} className="surface-warm h-28 w-28 sm:h-32 sm:w-32 rounded-xl overflow-hidden shrink-0">
                  <img
                    src={resolveProductImage(product.image_url)}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-widest text-muted-foreground">{product.category}</p>
                      <Link to={`/product/${product.id}`} className="font-display text-lg font-medium hover:text-accent transition-smooth block truncate">
                        {product.name}
                      </Link>
                    </div>
                    <button onClick={() => remove(product.id)} aria-label={t("cart.remove")} className="p-1 hover:bg-secondary rounded-full transition-smooth">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-border rounded-full">
                      <button onClick={() => setQty(product.id, quantity - 1)} className="h-9 w-9 flex items-center justify-center hover:bg-secondary rounded-l-full">
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-8 text-center text-sm tabular-nums">{quantity}</span>
                      <button onClick={() => setQty(product.id, quantity + 1)} className="h-9 w-9 flex items-center justify-center hover:bg-secondary rounded-r-full">
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <p className="font-medium tabular-nums">{formatPrice(quantity * Number(product.price))}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="lg:sticky lg:top-24 h-fit bg-card border border-border rounded-2xl p-8 shadow-soft">
            <h2 className="font-display text-xl font-medium mb-6">{t("cart.summary")}</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">{t("cart.subtotal")}</span><span className="tabular-nums">{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">{t("cart.shipping")}</span><span className="tabular-nums">{shipping === 0 ? t("cart.free") : formatPrice(shipping)}</span></div>
            </div>
            <div className="border-t border-border my-6" />
            <div className="flex justify-between font-medium text-lg">
              <span>{t("cart.total")}</span><span className="tabular-nums">{formatPrice(total)}</span>
            </div>
            <Link to="/checkout" className="block mt-8">
              <Button variant="hero" size="lg" className="w-full">{t("cart.checkout")}</Button>
            </Link>
            <p className="text-xs text-muted-foreground text-center mt-4">{t("cart.taxNote")}</p>
          </aside>
        </div>
      </section>
    </Layout>
  );
};

export default Cart;
