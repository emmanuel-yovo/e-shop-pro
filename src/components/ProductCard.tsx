import { Link } from "react-router-dom";
import { Product } from "@/types/product";
import { formatPrice } from "@/lib/format";
import { resolveProductImage } from "@/lib/productImage";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="group block animate-fade-up opacity-0"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="surface-warm aspect-square rounded-2xl overflow-hidden mb-4 relative">
        <img
          src={resolveProductImage(product.image_url)}
          alt={product.name}
          loading="lazy"
          width={1024}
          height={1024}
          className="w-full h-full object-cover transition-smooth group-hover:scale-105"
        />
        {product.featured && (
          <span className="absolute top-4 left-4 text-[10px] uppercase tracking-widest bg-background/90 backdrop-blur px-2.5 py-1 rounded-full font-medium">
            Featured
          </span>
        )}
      </div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-muted-foreground mb-1">
            {product.category}
          </p>
          <h3 className="font-display text-lg font-medium leading-tight">{product.name}</h3>
        </div>
        <p className="font-sans text-sm font-medium tabular-nums whitespace-nowrap pt-4">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}
