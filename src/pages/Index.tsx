import { Link } from "react-router-dom";
import { useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import heroImg from "@/assets/hero.jpg";

const Index = () => {
  const { products } = useProducts();
  const featured = useMemo(() => products.filter((p) => p.featured).slice(0, 3), [products]);
  const recent = useMemo(() => products.slice(0, 8), [products]);

  return (
    <Layout>
      {/* HERO */}
      <section className="surface-hero relative overflow-hidden">
        <div className="container pt-16 pb-24 md:pt-24 md:pb-32 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-6">
              Spring Collection · 2026
            </p>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-medium leading-[0.95] tracking-tight">
              Objects of <em className="font-display italic text-accent">quiet</em> intent.
            </h1>
            <p className="mt-8 text-lg text-muted-foreground max-w-md leading-relaxed">
              A curated catalogue of audio, apparel, and home essentials —
              designed to last, finished by hand, shipped carbon-neutral.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/shop">
                <Button variant="hero" size="xl">
                  Shop the collection <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/#stories">
                <Button variant="outline" size="xl">Our story</Button>
              </Link>
            </div>
          </div>

          <div className="relative animate-scale-in">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-product">
              <img
                src={heroImg}
                alt="Featured premium headphones"
                width={1920}
                height={1080}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-background/95 backdrop-blur-xl rounded-2xl p-5 shadow-elevated max-w-[220px] hidden md:block">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Editor's pick</p>
              <p className="font-display text-lg font-medium mt-1">Aura Headphones</p>
              <p className="text-sm text-muted-foreground mt-1">Tuned for stillness.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      {featured.length > 0 && (
        <section className="container py-24 md:py-32">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-3">Featured</p>
              <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight">
                Hand-picked this month.
              </h2>
            </div>
            <Link to="/shop" className="hidden md:inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* STORY STRIP */}
      <section id="stories" className="surface-dark text-background">
        <div className="container py-24 md:py-32 grid md:grid-cols-2 gap-12">
          <h2 className="font-display text-4xl md:text-6xl font-medium leading-tight tracking-tight">
            Made slowly, <em className="italic text-accent">on purpose.</em>
          </h2>
          <div className="space-y-6 text-background/70 text-base md:text-lg leading-relaxed">
            <p>
              Every product in our catalogue is sourced from a small studio we know by name.
              We meet the makers, we visit the workshops, we understand the process from raw
              material to finished object.
            </p>
            <p>
              That means smaller batches, longer lead times, and pieces that age well —
              the kind you keep, repair, and pass on rather than replace.
            </p>
          </div>
        </div>
      </section>

      {/* CATALOG PREVIEW */}
      <section className="container py-24 md:py-32">
        <div className="flex items-end justify-between mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight">
            New arrivals.
          </h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {recent.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Index;
