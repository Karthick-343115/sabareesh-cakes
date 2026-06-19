import { useNavigate } from "@tanstack/react-router";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";

export function CartDrawer() {
  const { items, open, setOpen, remove, setQty, total } = useCart();
  const navigate = useNavigate();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" onClick={() => setOpen(false)}>
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" />
      <aside
        className="absolute right-0 top-0 h-full w-full sm:max-w-md bg-background shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-display text-xl font-semibold">Your Cart</h3>
          <button onClick={() => setOpen(false)} className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center"><X className="w-4 h-4" /></button>
        </div>
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 gap-3">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center"><ShoppingBag className="w-7 h-7 text-muted-foreground" /></div>
            <p className="text-muted-foreground text-sm">Your cart is empty.<br />Add something sweet ✨</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {items.map((i) => (
              <div key={i.id} className="flex gap-3 p-3 rounded-2xl bg-secondary/40 border border-border/60">
                <img src={i.image} alt={i.name} className="w-20 h-20 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-medium text-sm leading-tight">{i.name}</h4>
                    <button onClick={() => remove(i.id)} className="text-muted-foreground hover:text-destructive"><Trash2 className="w-4 h-4" /></button>
                  </div>
                  <div className="text-[11px] text-muted-foreground mt-1 space-y-0.5">
                    {i.size && <div>Size: {i.size}</div>}
                    {i.flavour && <div>Flavour: {i.flavour}</div>}
                    {i.addons.length > 0 && <div>Add-ons: {i.addons.join(", ")}</div>}
                    {i.message && <div>"{i.message}"</div>}
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1 bg-background rounded-full border border-border">
                      <button onClick={() => setQty(i.id, i.quantity - 1)} className="w-7 h-7 flex items-center justify-center"><Minus className="w-3 h-3" /></button>
                      <span className="w-6 text-center text-sm">{i.quantity}</span>
                      <button onClick={() => setQty(i.id, i.quantity + 1)} className="w-7 h-7 flex items-center justify-center"><Plus className="w-3 h-3" /></button>
                    </div>
                    <div className="font-semibold text-sm">₹{i.unitPrice * i.quantity}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        {items.length > 0 && (
          <div className="border-t border-border p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total</span>
              <span className="text-2xl font-semibold">₹{total}</span>
            </div>
            <button
              onClick={() => { setOpen(false); navigate({ to: "/checkout" }); }}
              className="w-full rounded-full bg-foreground text-background py-3.5 text-sm font-medium hover:opacity-90 transition"
            >
              Checkout via WhatsApp
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}