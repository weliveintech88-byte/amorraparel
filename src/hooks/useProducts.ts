import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { products as staticProducts, type Product, type ColorVariant } from "@/data/products";
import setCocoa from "@/assets/products/set-cocoa.png";

const fallbackImg = setCocoa;

// Normalize a DB row to the existing Product shape so all current UI keeps working.
function toProduct(row: any, colorVariants: ColorVariant[]): Product {
  const images: string[] = (row.images ?? []).map((src: string) =>
    src.startsWith("/src/") ? src : src
  );
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description ?? "",
    longDescription: row.description ?? "",
    price: Number(row.price),
    originalPrice: row.compare_at_price ? Number(row.compare_at_price) : undefined,
    categoryId: row.category_id ?? "",
    images: images.length ? images : [fallbackImg],
    sizes: ["XS", "S", "M", "L", "XL"],
    colorVariants,
    isNew: !!row.is_new,
    isFeatured: !!row.featured,
  };
}

// Reuse the rich color variants from the static catalog so the product
// detail UI stays visually identical until the admin defines real variants.
const staticColors = staticProducts[0]?.colorVariants ?? [];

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
      if (error || !data || data.length === 0) {
        setProducts(staticProducts);
      } else {
        setProducts(data.map((r) => toProduct(r, staticColors)));
      }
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
      if (data) setProduct(toProduct(data, staticColors));
      else setProduct(staticProducts.find((p) => p.slug === slug) ?? null);
      setLoading(false);
    })();
    return () => { alive = false; };
  }, [slug]);

  return { product, loading };
}
