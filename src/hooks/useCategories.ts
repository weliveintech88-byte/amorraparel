import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { categories as staticCategories, type Category } from "@/data/products";

function toCategory(row: any): Category {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description ?? "",
    image: staticCategories[0]?.image ?? "",
  };
}

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>(staticCategories);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const { data, error } = await supabase
      .from("categories")
      .select("id,name,slug,description")
      .order("display_order");
    if (!error && data && data.length) setCategories(data.map(toCategory));
    setLoading(false);
  };

  useEffect(() => {
    load();
    const channel = supabase
      .channel("categories-changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "categories" }, () => load())
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, []);

  return { categories, loading };
}
