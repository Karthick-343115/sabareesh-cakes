import { Link } from "@tanstack/react-router";
import { Home, UtensilsCrossed, ShoppingBag, MessageCircle } from "lucide-react";
import { useCart } from "@/lib/cart";
import { WHATSAPP_NUMBER } from "@/data/products";

export function MobileNav() {
  const { count, setOpen } = useCart();
  return (
    <>
      <a
        href={`https://wa.me/${+917358892530}?text=Hello%20Foodie%20Express!%20I%20would%20like%20to%20place%20an%20order.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-24 right-4 md:bottom-6 md:right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[var(--shadow-soft)] hover:scale-105 transition"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-background/95 backdrop-blur border-t border-border">
        <div className="grid grid-cols-3 text-xs">
          <Link
            to="/"
            className="flex flex-col items-center gap-1 py-2.5"
            activeOptions={{ exact: true }}
            activeProps={{ className: "text-rose-deep" }}
          >
            <Home className="w-5 h-5" />
            Home
          </Link>
          <Link
            to="/menu"
            className="flex flex-col items-center gap-1 py-2.5"
            activeProps={{ className: "text-rose-deep" }}
          >
            <UtensilsCrossed className="w-5 h-5" />
            Menu
          </Link>
          <button
            onClick={() => setOpen(true)}
            className="relative flex flex-col items-center gap-1 py-2.5"
          >
            <ShoppingBag className="w-5 h-5" />
            Cart
            {count > 0 && (
              <span className="absolute top-1 right-[28%] w-4 h-4 rounded-full bg-rose-deep text-white text-[10px] flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>
      </nav>
    </>
  );
}
