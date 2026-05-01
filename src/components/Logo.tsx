import logo from "@/assets/products/amor-logo.png";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={logo}
      alt="Amor Apparel"
      className={cn("h-12 w-auto logo-drift", className)}
    />
  );
}
