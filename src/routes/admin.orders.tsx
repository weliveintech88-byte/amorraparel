import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { formatPrice } from "@/data/products";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/orders")({
  component: AdminOrders,
});

type OrderStatus = "pending" | "paid" | "shipped" | "delivered" | "cancelled";
type Order = {
  id: string; status: OrderStatus; total: number; customer_name: string; customer_email: string; created_at: string;
};

const statuses: OrderStatus[] = ["pending", "paid", "shipped", "delivered", "cancelled"];

function AdminOrders() {
  const [rows, setRows] = useState<Order[]>([]);

  const load = async () => {
    const { data } = await supabase.from("orders").select("id,status,total,customer_name,customer_email,created_at").order("created_at", { ascending: false });
    setRows((data ?? []) as Order[]);
  };
  useEffect(() => { load(); }, []);

  const update = async (id: string, status: string) => {
    const { error } = await supabase.from("orders").update({ status: status as Order["status"] }).eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Updated"); load(); }
  };

  return (
    <div>
      <h1 className="font-display text-4xl mb-8">Orders</h1>
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted text-left">
            <tr>
              <th className="p-3">Order</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Date</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.length === 0 ? (
              <tr><td colSpan={5} className="p-8 text-center text-muted-foreground">No orders yet.</td></tr>
            ) : rows.map((o) => (
              <tr key={o.id}>
                <td className="p-3 font-mono text-xs">#{o.id.slice(0, 8)}</td>
                <td className="p-3">{o.customer_name}<br/><span className="text-xs text-muted-foreground">{o.customer_email}</span></td>
                <td className="p-3">{new Date(o.created_at).toLocaleDateString()}</td>
                <td className="p-3">{formatPrice(Number(o.total))}</td>
                <td className="p-3">
                  <Select value={o.status} onValueChange={(v) => update(o.id, v)}>
                    <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                    <SelectContent>{statuses.map((s) => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}</SelectContent>
                  </Select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
