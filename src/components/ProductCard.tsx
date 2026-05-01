import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice, type Product } from "@/data/products";
import { toast } from "sonner";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const setCartOpen = useCartStore((s) => s.setCartOpen);
  const [colorIdx, setColorIdx] = useState(0);
  const variant = product.colorVariants[colorIdx];
  const image = variant.images[0] ?? product.images[0];

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const quickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image,
      size: product.sizes[1] ?? product.sizes[0],
      color: variant.color,
      quantity: 1,
    });
    toast.success(`Added ${product.name} (${variant.color})`);
    setCartOpen(true);
  };

  return (
    <Link to="/product/$slug" params={{ slug: product.slug }} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
        <img
          src={image}
          alt={`${product.name} in ${variant.color}`}
          className="product-img absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="bg-background text-foreground text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full">New</span>
          )}
          {discount > 0 && (
            <span className="bg-primary text-primary-foreground text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full">
              -{discount}%
            </span>
          )}
        </div>

        <button
          onClick={quickAdd}
          className="absolute bottom-3 left-3 right-3 bg-background/95 backdrop-blur text-foreground text-sm font-medium py-3 rounded-full opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all hover:bg-foreground hover:text-background"
        >
          Quick add
        </button>
      </div>

      <div className="pt-4 px-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg leading-tight">{product.name}</h3>
        </div>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="font-medium">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        <div className="flex gap-1.5 mt-3">
          {product.colorVariants.slice(0, 6).map((v, i) => (
            <button
              key={v.color}
              onClick={(e) => { e.preventDefault(); setColorIdx(i); }}
              aria-label={v.color}
              className={`h-4 w-4 rounded-full border transition-all ${
                colorIdx === i
                  ? "ring-2 ring-offset-2 ring-foreground border-background"
                  : "border-border hover:scale-110"
              }`}
              style={{ backgroundColor: v.hex }}
            />
          ))}
        </div>
      </div>
    </Link>
  );
}
