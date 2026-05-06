import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, ShoppingBag, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet";
import { useCartStore } from "@/store/cartStore";
import { Logo } from "./Logo";
import { AnnouncementBar } from "./AnnouncementBar";
import { CartDrawer } from "./CartDrawer";

const nav = [
  { name: "Shop", href: "/shop" as const },
  { name: "Sets", href: "/shop" as const, search: { category: "1" } },
  { name: "New", href: "/shop" as const, search: { new: true } },
  { name: "About", href: "/about" as const },
  { name: "Contact", href: "/contact" as const },
];

export function Header() {
  const itemCount = useCartStore((s) => s.getItemCount());
  const toggleCart = useCartStore((s) => s.toggleCart);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-40 md:h-44">
          {/* Mobile menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden -ml-2">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 bg-background">
              <SheetHeader>
                <SheetTitle className="font-display text-2xl">Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 mt-8">
                {nav.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    search={item.search as never}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-3 text-lg font-display border-b border-border"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>

          {/* Desktop nav left */}
          <nav className="hidden md:flex items-center gap-8 flex-1">
            {nav.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                search={item.search as never}
                className="text-sm tracking-wide text-foreground/75 hover:text-primary transition-colors"
                activeProps={{ className: "text-primary" }}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Logo */}
          <Link to="/" className="flex items-center justify-center md:flex-1 md:justify-center">
            <Logo className="h-32 md:h-40 w-auto" />
          </Link>

          {/* Right icons */}
          <div className="flex items-center gap-1 md:gap-2 md:flex-1 justify-end">
            <Button variant="ghost" size="icon" aria-label="Search">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" asChild aria-label="Account">
              <Link to="/account"><User className="h-5 w-5" /></Link>
            </Button>
            <Button variant="ghost" size="icon" className="relative" onClick={toggleCart} aria-label="Cart">
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[10px] rounded-full h-5 w-5 flex items-center justify-center font-medium">
                  {itemCount}
                </span>
              )}
            </Button>
          </div>
        </div>
      </header>
      <CartDrawer />
    </>
  );
}


