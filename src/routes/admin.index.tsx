import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { formatPrice } from "@/data/products";
import { Package, ShoppingBag, Users, DollarSign } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

function StatCard({ icon: Icon, label, value }: { icon: any; label: string; value: string | number }) {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-muted-foreground">{label}</span>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <p className="text-3xl font-display">{value}</p>
    </div>
  );
}

function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, orders: 0, customers: 0, revenue: 0 });

  useEffect(() => {
    (async () => {
      const [p, o, c, rev] = await Promise.all([
        supabase.from("products").select("id", { count: "exact", head: true }),
        supabase.from("orders").select("id", { count: "exact", head: true }),
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("orders").select("total"),
      ]);
      const revenue = (rev.data ?? []).reduce((s, r: any) => s + Number(r.total), 0);
      setStats({
        products: p.count ?? 0,
        orders: o.count ?? 0,
        customers: c.count ?? 0,
        revenue,
      });
    })();
  }, []);

  return (
    <div>
      <h1 className="font-display text-4xl mb-8">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Package} label="Products" value={stats.products} />
        <StatCard icon={ShoppingBag} label="Orders" value={stats.orders} />
        <StatCard icon={Users} label="Customers" value={stats.customers} />
        <StatCard icon={DollarSign} label="Revenue" value={formatPrice(stats.revenue)} />
      </div>
    </div>
  );
}
