import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/data/products";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — Amor Apparel" }] }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const navigate = useNavigate();
  const { items, getTotal, clearCart } = useCartStore();
  const { user } = useAuth();
  const subtotal = getTotal();
  const shipping = subtotal > 1000 || subtotal === 0 ? 0 : 80;
  const total = subtotal + shipping;
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) { toast.error("Your cart is empty."); return; }
    const fd = new FormData(e.currentTarget as HTMLFormElement);
    setSubmitting(true);

    if (user) {
      const address = {
        line1: fd.get("addr"), city: fd.get("city"),
        postal_code: fd.get("postal"), country: fd.get("country"),
      };
      const { data: order, error } = await supabase.from("orders").insert([{
        user_id: user.id,
        status: "paid" as const,
        subtotal, shipping, total,
        customer_name: `${fd.get("first")} ${fd.get("last")}`.trim(),
        customer_email: String(fd.get("email") ?? user.email ?? ""),
        shipping_address: address as never,
      }]).select().single();

      if (error || !order) {
        setSubmitting(false);
        return toast.error(error?.message ?? "Could not place order");
      }

      const itemsPayload = items.map((it) => ({
        order_id: order.id,
        product_id: /^[0-9a-f-]{36}$/i.test(it.productId) ? it.productId : null,
        product_name: it.name,
        variant_label: [it.color, it.size].filter(Boolean).join(" / ") || null,
        unit_price: it.price,
        quantity: it.quantity,
        image_url: it.image,
      }));
      await supabase.from("order_items").insert(itemsPayload);
    } else {
      // Demo mode for guests
      await new Promise((r) => setTimeout(r, 800));
    }

    toast.success("Order placed!");
    clearCart();
    setSubmitting(false);
    navigate({ to: user ? "/account" : "/" });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-md mx-auto text-center py-32 px-4">
          <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground/40 mb-4" />
          <h1 className="font-display text-3xl mb-3">Your cart is empty</h1>
          <p className="text-muted-foreground mb-6">Add a few pieces before you check out.</p>
          <Button asChild className="rounded-full"><Link to="/shop">Shop now</Link></Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-display text-4xl sm:text-5xl mb-10 text-center">Checkout</h1>

        <form onSubmit={onSubmit} className="grid lg:grid-cols-[1fr_400px] gap-12">
          <div className="space-y-10">
            <section>
              <h2 className="font-display text-2xl mb-4">Contact</h2>
              <div className="grid gap-3">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required className="mt-1.5" placeholder="you@example.com" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" type="tel" required className="mt-1.5" placeholder="082 000 0000" />
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl mb-4">Shipping address</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                <div><Label htmlFor="first">First name</Label><Input id="first" required className="mt-1.5" /></div>
                <div><Label htmlFor="last">Last name</Label><Input id="last" required className="mt-1.5" /></div>
                <div className="sm:col-span-2"><Label htmlFor="addr">Address</Label><Input id="addr" required className="mt-1.5" /></div>
                <div><Label htmlFor="city">City</Label><Input id="city" required className="mt-1.5" /></div>
                <div><Label htmlFor="postal">Postal code</Label><Input id="postal" required className="mt-1.5" /></div>
                <div className="sm:col-span-2"><Label htmlFor="country">Country</Label><Input id="country" required defaultValue="South Africa" className="mt-1.5" /></div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl mb-4">Payment</h2>
              <p className="text-sm text-muted-foreground mb-4 flex items-center gap-2"><Lock className="h-3.5 w-3.5" /> Demo checkout — no real payment processed.</p>
              <div className="grid gap-3">
                <div><Label htmlFor="card">Card number</Label><Input id="card" placeholder="4242 4242 4242 4242" className="mt-1.5" /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><Label htmlFor="exp">Expiry</Label><Input id="exp" placeholder="MM/YY" className="mt-1.5" /></div>
                  <div><Label htmlFor="cvv">CVV</Label><Input id="cvv" placeholder="123" className="mt-1.5" /></div>
                </div>
              </div>
            </section>
          </div>

          <aside className="bg-cream rounded-2xl p-6 h-fit lg:sticky lg:top-28">
            <h2 className="font-display text-2xl mb-4">Your order</h2>
            <ul className="space-y-3 mb-5 max-h-72 overflow-auto -mx-1 px-1">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 text-sm">
                  <div className="relative w-14 h-16 shrink-0">
                    <img src={item.image} alt="" className="w-full h-full object-cover rounded-md" />
                    <span className="absolute -top-1.5 -right-1.5 bg-foreground text-background text-[10px] rounded-full h-5 w-5 flex items-center justify-center">{item.quantity}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.color}{item.size ? ` • ${item.size}` : ""}</p>
                  </div>
                  <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
                </li>
              ))}
            </ul>
            <dl className="space-y-2 text-sm border-t border-border pt-4">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
              <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd></div>
              <div className="flex justify-between font-medium text-base border-t border-border pt-2 mt-2"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
            </dl>
            <Button type="submit" size="lg" className="w-full rounded-full mt-6" disabled={submitting}>
              {submitting ? "Placing order…" : `Place order — ${formatPrice(total)}`}
            </Button>
          </aside>
        </form>
      </div>
      <Footer />
    </div>
  );
}
