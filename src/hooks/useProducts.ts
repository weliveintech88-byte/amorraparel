import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { products as staticProducts, type Product } from "@/data/products";
import setCocoa from "@/assets/products/set-cocoa.png";

const fallbackImg = setCocoa;

function toProduct(row: any): Product {
  // Drop legacy bundler paths like "/src/assets/..." that won't resolve at runtime.
  const images: string[] = (row.images ?? []).filter(
    (src: string) => typeof src === "string" && !src.startsWith("/src/")
  );
  const finalImages = images.length ? images : [fallbackImg];
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description ?? "",
    longDescription: row.description ?? "",
    price: Number(row.price),
    originalPrice: row.compare_at_price ? Number(row.compare_at_price) : undefined,
    categoryId: row.category_id ?? "",
    images: finalImages,
    sizes: ["XS", "S", "M", "L", "XL"],
    colorVariants: [
      { color: "Default", hex: "#888888", images: finalImages, stock: Number(row.stock ?? 0) },
    ],
    isNew: !!row.is_new,
    isFeatured: !!row.featured,
  };
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(staticProducts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("active", true)
        .order("created_at", { ascending: false });
      if (!alive) return;
      if (error || !data) setProducts(staticProducts);
      else setProducts(data.map(toProduct));
      setLoading(false);
    })();
    return () => { alive = false; };
  }, []);

  return { products, loading };
}

export function useProductBySlug(slug: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      const { data } = await supabase
        .from("products")
        .select("*")
        .eq("slug", slug)
        .eq("active", true)
        .maybeSingle();
      if (!alive) return;
      if (data) setProduct(toProduct(data));
      else setProduct(staticProducts.find((p) => p.slug === slug) ?? null);
      setLoading(false);
    })();
    return () => { alive = false; };
  }, [slug]);

  return { product, loading };
}
