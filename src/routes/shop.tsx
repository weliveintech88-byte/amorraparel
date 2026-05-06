import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, X } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";
import { z } from "zod";

const shopSearchSchema = z.object({
  category: z.string().optional(),
  new: z.boolean().optional(),
  featured: z.boolean().optional(),
});

export const Route = createFileRoute("/shop")({
  validateSearch: shopSearchSchema,
  head: () => ({
    meta: [
      { title: "Shop — Amor Apparel" },
      { name: "description", content: "Browse the full Amor Apparel collection of women's activewear: matching sets, leggings, sports bras, jackets and more." },
      { property: "og:title", content: "Shop — Amor Apparel" },
      { property: "og:description", content: "Premium activewear for every move." },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const search = Route.useSearch();
  const { products } = useProducts();
  const { categories } = useCategories();
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("featured");
  const [category, setCategory] = useState<string>(search.category ?? "all");

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (q && !p.name.toLowerCase().includes(q.toLowerCase())) return false;
      if (category !== "all" && p.categoryId !== category) return false;
      if (search.new && !p.isNew) return false;
      if (search.featured && !p.isFeatured) return false;
      return true;
    });
    switch (sort) {
      case "price-low": list = [...list].sort((a, b) => a.price - b.price); break;
      case "price-high": list = [...list].sort((a, b) => b.price - a.price); break;
      case "name": list = [...list].sort((a, b) => a.name.localeCompare(b.name)); break;
      default: list = [...list].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }
    return list;
  }, [q, sort, category, search.new, search.featured, products]);

  const headerLabel = search.new
    ? "New Arrivals"
    : search.featured
      ? "Featured"
      : category !== "all"
        ? categories.find((c) => c.id === category)?.name
        : "All Products";

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        <div className="text-center mb-10">
          <p className="uppercase tracking-[0.3em] text-xs text-primary mb-3">Shop</p>
          <h1 className="font-display text-5xl sm:text-6xl">{headerLabel}</h1>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3 mb-10 items-stretch md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search…"
              className="pl-10 rounded-full bg-card"
            />
          </div>

          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="md:w-56 rounded-full bg-card">
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger className="md:w-48 rounded-full bg-card">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="name">Name A–Z</SelectItem>
              <SelectItem value="price-low">Price: Low → High</SelectItem>
              <SelectItem value="price-high">Price: High → Low</SelectItem>
            </SelectContent>
          </Select>

          {(q || category !== "all" || search.new || search.featured) && (
            <Button
              variant="ghost"
              onClick={() => { setQ(""); setCategory("all"); }}
              className="rounded-full"
            >
              <X className="h-4 w-4 mr-1" /> Clear
            </Button>
          )}
        </div>

        <p className="text-sm text-muted-foreground mb-6">
          Showing {filtered.length} {filtered.length === 1 ? "product" : "products"}
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-muted-foreground">No products match your filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
            {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
