import { Link } from "@tanstack/react-router";
import { Instagram, } from "lucide-react";
import { SiTiktok, SiWhatsapp } from "react-icons/si";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-foreground text-background mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2 max-w-md">
          <div className="bg-background rounded-xl inline-block p-4 mb-4">
            <Logo className="h-12 w-auto" />
          </div>
          <p className="text-background/70 leading-relaxed">
            Premium women's activewear designed in South Africa. Made to move with you —
            from morning lifts to lazy Sundays.
          </p>
          <div className="flex gap-3 mt-6">
            <a href="https://instagram.com/amor.apparel_" target="_blank" rel="noopener noreferrer"
               className="bg-background/10 hover:bg-background/20 transition-colors p-3 rounded-full">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" className="bg-background/10 hover:bg-background/20 transition-colors p-3 rounded-full">
              <SiTiktok className="h-4 w-4" />
            </a>
            <a href="#" className="bg-background/10 hover:bg-background/20 transition-colors p-3 rounded-full">
              <SiWhatsapp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg mb-4">Shop</h3>
          <ul className="space-y-2 text-background/70 text-sm">
            <li><Link to="/shop" className="hover:text-background">All products</Link></li>
            <li><Link to="/shop" search={{ category: "1" } as never} className="hover:text-background">Matching Sets</Link></li>
            <li><Link to="/shop" search={{ category: "2" } as never} className="hover:text-background">Leggings</Link></li>
            <li><Link to="/shop" search={{ category: "3" } as never} className="hover:text-background">Sports Bras</Link></li>
            <li><Link to="/shop" search={{ new: true } as never} className="hover:text-background">New Arrivals</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg mb-4">Help</h3>
          <ul className="space-y-2 text-background/70 text-sm">
            <li><Link to="/about" className="hover:text-background">About</Link></li>
            <li><Link to="/contact" className="hover:text-background">Contact</Link></li>
            <li><Link to="/faqs" className="hover:text-background">FAQs</Link></li>
            <li><a href="mailto:returns@amorapparel.co.za" className="hover:text-background">Returns</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-background/50">
          <p>© {new Date().getFullYear()} Amor Apparel. Made with love in South Africa.</p>
          <p>
            Created by{" "}
            <a
              href="https://www.welit.co.za"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-background underline-offset-4 hover:underline"
            >
              WeLIT
            </a>
          </p>
          <p>#AmorOnTheMove</p>
        </div>
      </div>
    </footer>
  );
}
