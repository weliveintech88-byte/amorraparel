import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Instagram, MessageCircle } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Amor Apparel" },
      { name: "description", content: "Get in touch with Amor Apparel for orders, returns, or just to say hi." },
      { property: "og:title", content: "Contact — Amor Apparel" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-xs text-primary mb-4">Get in touch</p>
          <h1 className="font-display text-5xl sm:text-6xl">We'd love to hear from you</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <a href="mailto:support@amorapparel.co.za" className="flex items-start gap-4 p-6 rounded-2xl bg-cream hover:bg-primary-soft transition-colors">
              <Mail className="h-5 w-5 text-primary mt-1" />
              <div>
                <p className="font-display text-xl">Email us</p>
                <p className="text-sm text-muted-foreground">support@amorapparel.co.za</p>
                <p className="text-sm text-muted-foreground">orders@amorapparel.co.za</p>
              </div>
            </a>
            <a href="https://instagram.com/amor.apparel_" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-6 rounded-2xl bg-cream hover:bg-primary-soft transition-colors">
              <Instagram className="h-5 w-5 text-primary mt-1" />
              <div>
                <p className="font-display text-xl">Instagram</p>
                <p className="text-sm text-muted-foreground">@amor.apparel_</p>
              </div>
            </a>
            <a href="#" className="flex items-start gap-4 p-6 rounded-2xl bg-cream hover:bg-primary-soft transition-colors">
              <MessageCircle className="h-5 w-5 text-primary mt-1" />
              <div>
                <p className="font-display text-xl">WhatsApp</p>
                <p className="text-sm text-muted-foreground">Tap to start a chat</p>
              </div>
            </a>
          </div>

          <form
            className="bg-card rounded-2xl p-8 border border-border space-y-4"
            onSubmit={(e) => { e.preventDefault(); toast.success("Thanks — we'll be in touch shortly."); (e.target as HTMLFormElement).reset(); }}
          >
            <h2 className="font-display text-2xl mb-2">Send a message</h2>
            <div><Label htmlFor="cname">Name</Label><Input id="cname" required className="mt-1.5" /></div>
            <div><Label htmlFor="cemail">Email</Label><Input id="cemail" type="email" required className="mt-1.5" /></div>
            <div><Label htmlFor="csubj">Subject</Label><Input id="csubj" required className="mt-1.5" /></div>
            <div><Label htmlFor="cmsg">Message</Label><Textarea id="cmsg" required rows={5} className="mt-1.5" /></div>
            <Button type="submit" className="w-full rounded-full" size="lg">Send message</Button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}
