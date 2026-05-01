import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/faqs")({
  head: () => ({
    meta: [
      { title: "FAQs — Amor Apparel" },
      { name: "description", content: "Answers to common questions about shipping, sizing, returns and care." },
    ],
  }),
  component: FaqsPage,
});

const faqs = [
  {
    q: "Do you ship internationally?",
    a: "Currently we ship across South Africa. For international orders, please DM us on Instagram and we'll arrange a quote.",
  },
  {
    q: "What sizes do you offer?",
    a: "We currently stock sizes XS to XL. Please refer to our size guide before ordering — our fits run true to size.",
  },
  {
    q: "What is your return policy?",
    a: "Returns are accepted within 7 days of delivery if items are unworn and in original packaging. Email returns@amorapparel.co.za to start a return.",
  },
  {
    q: "How do I care for my items?",
    a: "Machine wash cold with like colors. Do not tumble dry. Avoid ironing directly on prints or logos. Lay flat to dry to keep the fabric soft and sculpting.",
  },
  {
    q: "How long does shipping take?",
    a: "Standard delivery within South Africa takes 2–5 business days. You'll receive a tracking link by email when your order ships.",
  },
];

function FaqsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <p className="uppercase tracking-[0.3em] text-xs text-primary mb-4 text-center">Help center</p>
        <h1 className="font-display text-5xl sm:text-6xl text-center mb-12">Frequently asked</h1>
        <Accordion type="single" collapsible className="space-y-2">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`f-${i}`} className="bg-cream rounded-xl px-5 border-none">
              <AccordionTrigger className="font-display text-lg hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <Footer />
    </div>
  );
}
