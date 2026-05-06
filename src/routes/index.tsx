import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Truck, RefreshCcw, Heart } from "lucide-react";
import { heroImage, lifestyleImages } from "@/data/products";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Amor Apparel — Where Fitness Meets Confidence" },
      { name: "description", content: "Premium women's activewear that blends functionality, comfort, and fierce style. Shop matching sets, leggings, sports bras and more." },
      { property: "og:title", content: "Amor Apparel — Where Fitness Meets Confidence" },
      { property: "og:description", content: "Premium women's activewear designed to move with you." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { products } = useProducts();
  const { categories } = useCategories();
  const featured = products.filter((p) => p.isFeatured);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative">
        <div className="grid md:grid-cols-2 min-h-[80vh]">
          <div className="flex items-center px-6 sm:px-10 lg:px-20 py-16 lg:py-24 bg-cream">
            <div className="max-w-xl">
              <p className="uppercase tracking-[0.3em] text-xs text-primary mb-6">New Season · Purple Range</p>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-balance">
                Where fitness meets <em className="text-primary not-italic">confidence.</em>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground text-pretty max-w-md">
                Premium activewear made to move with you — from morning lifts to lazy
                Sundays. Buttery-soft. Squat-proof. Quietly powerful.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-full px-8">
                  <Link to="/shop">Shop the collection</Link>
                </Button>
                <Button asChild size="lg" variant="ghost" className="rounded-full px-8">
                  <Link to="/about">
                    Our story <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="mt-12 flex items-center gap-8 text-xs text-muted-foreground">
                <div>
                  <p className="font-display text-2xl text-foreground">4.9</p>
                  <p>2,000+ reviews</p>
                </div>
                <div>
                  <p className="font-display text-2xl text-foreground">XS–XL</p>
                  <p>True to size</p>
                </div>
                <div>
                  <p className="font-display text-2xl text-foreground">SA</p>
                  <p>Made & shipped</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative bg-primary-soft overflow-hidden min-h-[60vh] md:min-h-full">
            <img
              src={heroImage}
              alt="Woman in Amor Apparel activewear"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="border-y border-border bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { Icon: Sparkles, label: "Buttery soft fabric" },
            { Icon: Truck, label: "Free SA shipping over R1000" },
            { Icon: RefreshCcw, label: "Easy 7-day returns" },
            { Icon: Heart, label: "Made for real women" },
          ].map(({ Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <Icon className="h-5 w-5 text-primary" />
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Collections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <p className="uppercase tracking-[0.3em] text-xs text-primary mb-3">Shop by category</p>
            <h2 className="font-display text-4xl sm:text-5xl">Explore our collections</h2>
          </div>
          <Link to="/shop" className="text-sm underline underline-offset-4 hover:text-primary">
            View all products
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat, i) => (
            <Link
              key={cat.id}
              to="/shop"
              search={{ category: cat.id } as never}
              className={`group relative overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-[4/5]"}`}
            >
              <img src={cat.image} alt={cat.name} className="product-img absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-background">
                <h3 className="font-display text-xl md:text-2xl leading-tight">{cat.name}</h3>
                <p className="text-xs opacity-80 mt-1">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Purple Range Feature */}
      <section className="bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-xs opacity-80 mb-4">Featured Collection</p>
            <h2 className="font-display text-5xl sm:text-6xl leading-[1.05]">
              Purple Range — Bold. Soft. Unstoppable.
            </h2>
            <p className="mt-6 text-lg opacity-90 max-w-md">
              Compression support, buttery-soft feel, and confidence-boosting design.
              Built for the woman who shows up — every day.
            </p>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="mt-10 rounded-full px-8 bg-background text-foreground hover:bg-background/90"
            >
              <Link to="/shop" search={{ featured: true } as never}>
                Shop the Range <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {lifestyleImages.slice(0, 4).map((img, i) => (
              <div
                key={i}
                className={`overflow-hidden rounded-2xl ${i % 2 === 0 ? "aspect-[3/4]" : "aspect-[3/4] mt-8"}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex justify-between items-end mb-10">
          <div>
            <p className="uppercase tracking-[0.3em] text-xs text-primary mb-3">Just landed</p>
            <h2 className="font-display text-4xl sm:text-5xl">New arrivals</h2>
          </div>
          <Link to="/shop" search={{ new: true } as never} className="text-sm underline underline-offset-4 hover:text-primary">
            See all
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {newArrivals.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Featured grid */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center mb-12">
            <p className="uppercase tracking-[0.3em] text-xs text-primary mb-3">Bestsellers</p>
            <h2 className="font-display text-4xl sm:text-5xl">Pieces she keeps coming back to</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* About snippet */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <p className="uppercase tracking-[0.3em] text-xs text-primary mb-6">Born to move</p>
        <h2 className="font-display text-4xl sm:text-5xl text-balance">
          More than activewear. <em className="text-primary not-italic">Self-love in motion.</em>
        </h2>
        <p className="mt-8 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
          Amor Apparel was created for women who want more from their workout wear —
          more comfort, more confidence, more results. A premium nylon-spandex blend
          that hugs in all the right places, supports your every move, and breathes
          when you need it most.
        </p>
        <Button asChild variant="ghost" size="lg" className="mt-8 rounded-full">
          <Link to="/about">Read our story <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </section>

      <Footer />
    </div>
  );
}
