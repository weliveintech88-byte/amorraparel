import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Heart, Eye, Dumbbell } from "lucide-react";
import { lifestyleImages } from "@/data/products";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Amor Apparel" },
      { name: "description", content: "Born to move. Built to inspire. Amor Apparel was created for women who want more from their workout wear." },
      { property: "og:title", content: "About — Amor Apparel" },
      { property: "og:description", content: "Born to move. Built to inspire." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <p className="uppercase tracking-[0.3em] text-xs text-primary mb-6">Our Story</p>
        <h1 className="font-display text-5xl sm:text-7xl text-balance leading-[1.05]">
          Born to move. <em className="text-primary not-italic">Built to inspire.</em>
        </h1>
        <p className="mt-8 text-lg text-muted-foreground text-pretty leading-relaxed">
          Amor Apparel was created for women who want more from their workout wear —
          more comfort, more confidence, more results. We believe looking good and
          feeling great should go hand in hand.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-3 mb-24">
        {lifestyleImages.slice(0, 8).map((img, i) => (
          <div key={i} className={`overflow-hidden rounded-2xl ${i % 3 === 0 ? "aspect-[3/4]" : "aspect-square"} ${i === 1 || i === 5 ? "translate-y-6" : ""}`}>
            <img src={img} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
      </section>

      <section className="bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid md:grid-cols-3 gap-10 text-center">
          {[
            { Icon: Eye, title: "Look powerful", text: "Cuts that flatter, fabric that performs." },
            { Icon: Heart, title: "Feel beautiful", text: "Buttery-soft, all-day comfort." },
            { Icon: Dumbbell, title: "Train harder", text: "Compression and support that moves with you." },
          ].map(({ Icon, title, text }) => (
            <div key={title}>
              <div className="bg-primary text-primary-foreground inline-flex p-4 rounded-full mb-4">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl mb-2">{title}</h3>
              <p className="text-muted-foreground text-sm">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h2 className="font-display text-4xl sm:text-5xl mb-6">More than activewear.</h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Our apparel is made from a premium nylon-spandex blend that hugs in all the
          right places, supports your every move, and breathes when you need it most.
          It's self-love in motion.
        </p>
        <Button asChild size="lg" className="mt-10 rounded-full"><Link to="/shop">Shop the collection</Link></Button>
      </section>

      <Footer />
    </div>
  );
}
