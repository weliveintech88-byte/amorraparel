import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/data/products";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Cart — Amor Apparel" }] }),
  component: CartPage,
});

function CartPage() {
  const { items, updateQuantity, removeItem, getTotal } = useCartStore();
  const subtotal = getTotal();
  const shipping = subtotal > 1000 || subtotal === 0 ? 0 : 80;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-display text-5xl mb-12 text-center">Your cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground/40 mb-4" />
            <p className="text-muted-foreground mb-6">Your cart is empty.</p>
            <Button asChild size="lg" className="rounded-full"><Link to="/shop">Start shopping</Link></Button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr_360px] gap-12">
            <div className="divide-y divide-border">
              {items.map((item) => (
                <div key={item.id} className="py-6 flex gap-4">
                  <img src={item.image} alt={item.name} className="w-24 h-32 rounded-lg object-cover bg-muted" />
                  <div className="flex-1">
                    <div className="flex justify-between gap-4">
                      <div>
                        <h3 className="font-display text-lg">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.color}{item.size ? ` • ${item.size}` : ""}</p>
                      </div>
                      <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-border rounded-full">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-2"><Minus className="h-3 w-3" /></button>
                        <span className="px-2 text-sm w-8 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-2"><Plus className="h-3 w-3" /></button>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-muted-foreground hover:text-destructive flex items-center gap-1.5 text-sm">
                        <Trash2 className="h-4 w-4" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="bg-cream rounded-2xl p-6 h-fit lg:sticky lg:top-28">
              <h2 className="font-display text-2xl mb-6">Order summary</h2>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
                <div className="flex justify-between">
                  <dt>Shipping</dt>
                  <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
                </div>
                {shipping === 0 && subtotal > 0 && (
                  <p className="text-xs text-primary">You qualify for free shipping ✦</p>
                )}
                <div className="border-t border-border pt-3 flex justify-between font-medium text-base">
                  <dt>Total</dt><dd>{formatPrice(total)}</dd>
                </div>
              </dl>
              <Button asChild size="lg" className="w-full rounded-full mt-6">
                <Link to="/checkout">Checkout</Link>
              </Button>
              <Button asChild variant="ghost" className="w-full mt-2">
                <Link to="/shop">Continue shopping</Link>
              </Button>
            </aside>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
