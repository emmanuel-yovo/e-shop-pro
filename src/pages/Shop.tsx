import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { CategoryFilter } from "@/components/CategoryFilter";
import { useProducts } from "@/hooks/useProducts";

const Shop = () => {
  const { products, loading } = useProducts();
  const [params, setParams] = useSearchParams();
  const [active, setActive] = useState<string>(params.get("cat") ?? "All");

  useEffect(() => {
    const cat = params.get("cat");
    if (cat) setActive(cat);
  }, [params]);

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))).sort(),
    [products],
  );

  const filtered = useMemo(
    () => (active === "All" ? products : products.filter((p) => p.category === active)),
    [products, active],
  );

  const handleChange = (cat: string) => {
    setActive(cat);
    if (cat === "All") setParams({});
    else setParams({ cat });
  };

  return (
    <Layout>
      <section className="container pt-16 pb-12">
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-4">Catalogue</p>
        <h1 className="font-display text-5xl md:text-6xl font-medium tracking-tight max-w-2xl">
          Everything, in one quiet place.
        </h1>
      </section>

      <section className="container sticky top-16 z-40 bg-background/85 backdrop-blur-xl py-4 -mb-2">
        <CategoryFilter categories={categories} active={active} onChange={handleChange} />
      </section>

      <section className="container py-12">
        {loading ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-square bg-muted rounded-2xl mb-4" />
                <div className="h-4 bg-muted rounded w-2/3 mb-2" />
                <div className="h-3 bg-muted rounded w-1/3" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center text-muted-foreground py-24">No products in this category yet.</p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
};

export default Shop;
