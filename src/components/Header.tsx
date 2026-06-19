import { Link } from "@tanstack/react-router";
import { ShoppingBag, Cake } from "lucide-react";
import { useCart } from "@/lib/cart";

export function Header() {
  const { count, setOpen } = useCart();
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-full bg-[var(--gradient-pink)] flex items-center justify-center shadow-[var(--shadow-soft)]">
            <Cake className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-semibold">Sabareesh</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground -mt-1">Cakes & Crumbs</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link to="/" activeOptions={{ exact: true }} className="hover:text-rose-deep [&[data-status=active]]:text-rose-deep" style={{}}>Home</Link>
          <Link to="/menu" className="hover:opacity-80" activeProps={{ className: "font-semibold" }}>Menu</Link>
          <Link to="/about" className="hover:opacity-80" activeProps={{ className: "font-semibold" }}>About</Link>
          <Link to="/contact" className="hover:opacity-80" activeProps={{ className: "font-semibold" }}>Contact</Link>
        </nav>
        <button
          onClick={() => setOpen(true)}
          className="relative inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-[var(--shadow-soft)] hover:opacity-90 transition"
        >
          <ShoppingBag className="w-4 h-4" />
          <span className="hidden sm:inline">Cart</span>
          {count > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-foreground text-background text-[11px] font-semibold flex items-center justify-center">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}