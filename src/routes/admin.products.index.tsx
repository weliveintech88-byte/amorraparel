import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { formatPrice } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/products/")({
  component: AdminProducts,
});

type Row = { id: string; name: string; slug: string; price: number; stock: number; active: boolean; featured: boolean };

function AdminProducts() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from("products").select("id,name,slug,price,stock,active,featured").order("created_at", { ascending: false });
    setRows((data ?? []) as Row[]);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const remove = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Deleted"); load(); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-4xl">Products</h1>
        <Button asChild><Link to="/admin/products/$id" params={{ id: "new" }}><Plus className="h-4 w-4 mr-2" />New product</Link></Button>
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted text-left">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Status</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr><td colSpan={5} className="p-8 text-center text-muted-foreground">Loading…</td></tr>
            ) : rows.length === 0 ? (
              <tr><td colSpan={5} className="p-8 text-center text-muted-foreground">No products yet.</td></tr>
            ) : rows.map((r) => (
              <tr key={r.id}>
                <td className="p-3 font-medium">{r.name}</td>
                <td className="p-3">{formatPrice(Number(r.price))}</td>
                <td className="p-3">{r.stock}</td>
                <td className="p-3">
                  <span className={`text-xs px-2 py-0.5 rounded ${r.active ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-600"}`}>
                    {r.active ? "Active" : "Hidden"}
                  </span>
                  {r.featured && <span className="ml-2 text-xs px-2 py-0.5 rounded bg-primary/10 text-primary">Featured</span>}
                </td>
                <td className="p-3 text-right">
                  <Button asChild variant="ghost" size="icon"><Link to="/admin/products/$id" params={{ id: r.id }}><Pencil className="h-4 w-4" /></Link></Button>
                  <Button variant="ghost" size="icon" onClick={() => remove(r.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
