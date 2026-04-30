import { Link } from "react-router-dom";
import { useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import heroImg from "@/assets/hero.jpg";

const Index = () => {
  const { products } = useProducts();
  const { t } = useTranslation();
  const featured = useMemo(() => products.filter((p) => p.featured).slice(0, 3), [products]);
  const recent = useMemo(() => products.slice(0, 8), [products]);

  return (
    <Layout>
      {/* HERO */}
      <section className="surface-hero relative overflow-hidden">
        <div className="container pt-16 pb-24 md:pt-24 md:pb-32 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-6">
              {t("home.eyebrow")}
            </p>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-medium leading-[0.95] tracking-tight">
              {t("home.titleA")} <em className="font-display italic text-accent">{t("home.titleEm")}</em> {t("home.titleB")}
            </h1>
            <p className="mt-8 text-lg text-muted-foreground max-w-md leading-relaxed">
              {t("home.lede")}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/shop">
                <Button variant="hero" size="xl">
                  {t("home.shopCta")} <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/#stories">
                <Button variant="outline" size="xl">{t("home.storyCta")}</Button>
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
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{t("home.editorPick")}</p>
              <p className="font-display text-lg font-medium mt-1">{t("home.editorTitle")}</p>
              <p className="text-sm text-muted-foreground mt-1">{t("home.editorSub")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      {featured.length > 0 && (
        <section className="container py-24 md:py-32">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-3">{t("home.featuredEyebrow")}</p>
              <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight">
                {t("home.featuredTitle")}
              </h2>
            </div>
            <Link to="/shop" className="hidden md:inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth">
              {t("home.viewAll")} <ArrowRight className="h-4 w-4" />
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
            {t("home.storyTitleA")} <em className="italic text-accent">{t("home.storyTitleEm")}</em>
          </h2>
          <div className="space-y-6 text-background/70 text-base md:text-lg leading-relaxed">
            <p>{t("home.storyP1")}</p>
            <p>{t("home.storyP2")}</p>
          </div>
        </div>
      </section>

      {/* CATALOG PREVIEW */}
      <section className="container py-24 md:py-32">
        <div className="flex items-end justify-between mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight">
            {t("home.newArrivals")}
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
