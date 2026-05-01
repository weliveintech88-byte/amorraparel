import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Heart, Minus, Plus, Star, Truck, Shield, RefreshCcw } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { products, formatPrice, type Product } from "@/data/products";
import { toast } from "sonner";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }): { product: Product } => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — Amor Apparel` },
          { name: "description", content: loaderData.product.description },
          { property: "og:title", content: `${loaderData.product.name} — Amor Apparel` },
          { property: "og:description", content: loaderData.product.description },
          { property: "og:image", content: loaderData.product.images[0] },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <h1 className="font-display text-5xl">Product not found</h1>
      <Link to="/shop" className="mt-6 underline">Back to shop</Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const addItem = useCartStore((s) => s.addItem);
  const setCartOpen = useCartStore((s) => s.setCartOpen);

  const [variantIdx, setVariantIdx] = useState(0);
  const variant = product.colorVariants[variantIdx];
  const gallery = variant.images.length > 1 ? variant.images : product.images;
  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState<string>("");
  const [qty, setQty] = useState(1);

  const handleAdd = () => {
    if (!size) { toast.error("Please choose a size."); return; }
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: gallery[0],
      size, color: variant.color, quantity: qty,
    });
    toast.success(`Added ${product.name} (${variant.color}, ${size})`);
    setCartOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <nav className="text-xs text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/shop" className="hover:text-foreground">Shop</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Gallery */}
          <div className="grid grid-cols-[80px_1fr] gap-3">
            <div className="flex flex-col gap-3">
              {gallery.map((img: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className={`aspect-[4/5] overflow-hidden rounded-lg border-2 ${imgIdx === i ? "border-foreground" : "border-transparent"}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
              <img
                key={gallery[imgIdx]}
                src={gallery[imgIdx]}
                alt={`${product.name} in ${variant.color}`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Details */}
          <div className="lg:sticky lg:top-28 self-start">
            {product.isNew && (
              <span className="inline-block bg-primary-soft text-primary text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full mb-4">
                New arrival
              </span>
            )}
            <h1 className="font-display text-4xl sm:text-5xl leading-tight">{product.name}</h1>
            <div className="flex items-center gap-3 mt-3">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current text-foreground" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">4.8 (236)</span>
            </div>

            <div className="flex items-baseline gap-3 mt-5">
              <span className="font-display text-3xl">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-base text-muted-foreground line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="mt-5 text-muted-foreground leading-relaxed">{product.longDescription}</p>

            {/* Color */}
            <div className="mt-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-medium">Color: <span className="text-muted-foreground">{variant.color}</span></p>
              </div>
              <div className="flex gap-2.5">
                {product.colorVariants.map((v: Product["colorVariants"][number], i: number) => (
                  <button
                    key={v.color}
                    onClick={() => { setVariantIdx(i); setImgIdx(0); }}
                    aria-label={v.color}
                    className={`h-9 w-9 rounded-full border transition-all ${
                      variantIdx === i
                        ? "ring-2 ring-offset-2 ring-foreground border-background"
                        : "border-border hover:scale-110"
                    }`}
                    style={{ backgroundColor: v.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mt-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-medium">Size</p>
                <button className="text-xs underline text-muted-foreground hover:text-foreground">Size guide</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s: string) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`min-w-[3rem] px-4 py-2.5 rounded-full text-sm border transition-colors ${
                      size === s
                        ? "bg-foreground text-background border-foreground"
                        : "border-border hover:border-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Qty + Add */}
            <div className="mt-8 flex items-center gap-3">
              <div className="flex items-center border border-border rounded-full">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-3"><Minus className="h-3 w-3" /></button>
                <span className="w-8 text-center text-sm">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="px-4 py-3"><Plus className="h-3 w-3" /></button>
              </div>
              <Button size="lg" className="flex-1 rounded-full" onClick={handleAdd}>
                Add to cart — {formatPrice(product.price * qty)}
              </Button>
              <Button size="lg" variant="outline" className="rounded-full" aria-label="Wishlist">
                <Heart className="h-4 w-4" />
              </Button>
            </div>

            {/* Trust badges */}
            <div className="mt-8 grid grid-cols-3 gap-3 text-xs text-muted-foreground">
              <div className="flex flex-col items-center text-center gap-1.5 p-3 rounded-lg bg-muted">
                <Truck className="h-4 w-4 text-foreground" /> Free over R1000
              </div>
              <div className="flex flex-col items-center text-center gap-1.5 p-3 rounded-lg bg-muted">
                <RefreshCcw className="h-4 w-4 text-foreground" /> 7-day returns
              </div>
              <div className="flex flex-col items-center text-center gap-1.5 p-3 rounded-lg bg-muted">
                <Shield className="h-4 w-4 text-foreground" /> Secure checkout
              </div>
            </div>

            {/* Details accordion */}
            <Accordion type="single" collapsible className="mt-10">
              <AccordionItem value="fabric">
                <AccordionTrigger>Fabric & care</AccordionTrigger>
                <AccordionContent>
                  Premium nylon-spandex blend (78% nylon, 22% spandex). Four-way stretch,
                  sweat-wicking, and squat-proof. Machine wash cold, lay flat to dry. Do not
                  iron prints or logos.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="ship">
                <AccordionTrigger>Shipping & returns</AccordionTrigger>
                <AccordionContent>
                  Free shipping across South Africa on orders over R1000. Standard delivery
                  2–5 business days. 7-day returns on unworn items in original packaging —
                  email returns@amorapparel.co.za.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="size">
                <AccordionTrigger>Size & fit</AccordionTrigger>
                <AccordionContent>
                  True to size. If you're between sizes, we recommend sizing up for a relaxed
                  fit or staying true for compression. Sizes XS–XL available.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
