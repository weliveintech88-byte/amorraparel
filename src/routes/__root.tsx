import { Outlet, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/hooks/useAuth";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Amor Apparel — Where Fitness Meets Confidence" },
      { name: "description", content: "Premium women's activewear made to move with you. Matching sets, leggings, sports bras and more — designed in South Africa." },
      { name: "author", content: "Amor Apparel" },
      { property: "og:title", content: "Amor Apparel — Where Fitness Meets Confidence" },
      { property: "og:description", content: "Premium women's activewear made to move with you. Matching sets, leggings, sports bras and more — designed in South Africa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Amor Apparel — Where Fitness Meets Confidence" },
      { name: "twitter:description", content: "Premium women's activewear made to move with you. Matching sets, leggings, sports bras and more — designed in South Africa." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/31a6bf15-8e7d-494a-996a-9d48c9825e29" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/31a6bf15-8e7d-494a-996a-9d48c9825e29" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Karla:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <AuthProvider>
      <Outlet />
      <WhatsAppWidget />
      <Toaster position="bottom-right" />
    </AuthProvider>
  );
}

function NotFoundComponent() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <h1 className="font-display text-7xl">404</h1>
      <p className="mt-3 text-muted-foreground">This page wandered off.</p>
      <a href="/" className="mt-6 underline">Back home</a>
    </div>
  );
}
