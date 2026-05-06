import { MessageCircle } from "lucide-react";

const PHONE = "27749214931"; // +27 74 921 4931
const MESSAGE = "Hi Amor Apparel! I'd like to ask about…";

export function WhatsAppWidget() {
  const href = `https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 hover:bg-[#1ebe57]"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="text-sm font-medium hidden sm:inline">WhatsApp us</span>
    </a>
  );
}
